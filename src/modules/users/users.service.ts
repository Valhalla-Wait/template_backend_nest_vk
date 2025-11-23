import { In, Repository } from 'typeorm';
import { Inject, Injectable, Logger, forwardRef } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import {
  CreateUserDto,
  UpdateUserTeamDto,
  NotifyReceiptDto,
} from '@/modules/users/dto/user.in.dto';
import { UsersExceptions } from '@/exceptions/users';
import { ChatbotService } from '@/modules/chatbot/chatbot.service';
import { ApiSuccessResponse } from '@/common/ApiSuccessResponse';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { TeamType } from '@/constants/team-type';
import { calculateUserPoints } from '@/utils/calculations/calculateUserPoints';
import { AchievementService } from '@/modules/achievements/achievements.service';
import { OutputUserStepsSaved } from '@/modules/users/dto/user.out.dto';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';
import { VkApiService } from '@/modules/vk/api.service';
import { VkExceptions } from '@/exceptions/vk';
import { AchievementId } from '@/constants/achievement-id';
import { UserVkSteps } from '@/modules/users/dto/user.shared.dto';
import { AchievingType } from '@/constants/achievement-conditions';
import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';
import { catchSelfException } from '@/utils/catchSelfException';
import { SettingsService } from '@/modules/settings/settings.service';
import { SettingsName } from '@/constants/settings-name';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
    @InjectRepository(AchievementEntity)
    private readonly achievementsRepository: Repository<AchievementEntity>,
    @InjectRepository(UserAchievementEntity)
    private readonly usersAchievementsRepository: Repository<UserAchievementEntity>,

    @Inject(forwardRef(() => VkApiService))
    private readonly vkApiService: VkApiService,

    @Inject(forwardRef(() => SettingsService))
    private readonly settingsService: SettingsService,

    @Inject(forwardRef(() => ChatbotService))
    private readonly chatbotService: ChatbotService,

    @Inject(forwardRef(() => AchievementService))
    private readonly achievementService: AchievementService,
  ) {}

  private readonly logger = new Logger(UsersService.name);

  create(data: CreateUserDto) {
    return this.usersRepository.save(data);
  }

  delete(vkId: number) {
    return this.usersRepository.delete({
      vkId,
    });
  }

  async findByIdOrError(vkId: number, withoutThrow = false): Promise<UserEntity | null> {
    const user = await this.usersRepository.findOne({
      where: { vkId },
      relations: {
        events: true,
        achievements: { achievement: true },
      },
    });

    if (!user && !withoutThrow) {
      throw UsersExceptions.UserNotFound();
    }

    return user;
  }

  async findByIds(vkIds: number[]): Promise<UserEntity[]> {
    const users = this.usersRepository.find({
      where: { vkId: In(vkIds) },
      relations: {
        events: true,
        achievements: { achievement: true },
      },
    });

    return users;
  }

  async sendAchievementsForSelectCommand({ vkId }: UserEntity) {
    const user = await this.findByIdOrError(vkId);

    const isDruidUserTeam = user.team === TeamType.druids;
    const teamAchievement = isDruidUserTeam
      ? AchievementId.MASKA_POSVYASHENIYA
      : AchievementId.MASKA_INICIACII;
    const receiptAchievement = isDruidUserTeam
      ? AchievementId.MASKA_VODNYJ_MIR
      : AchievementId.MASKA_C_VISION;

    try {
      // NOTE:
      // Отправляем бот-приветствие,
      // Если юзер не начал чат с ботом, зашел в приложение и выбрал команду
      if (!user.isStartChatBot) {
        await this.chatbotService.sendGreetingMessages(user.vkId);
      }

      // NOTE:
      // Отправка набора стикеров. Нужно ли ждать?
      await this.chatbotService.sendStickerPack(user.vkId);
    } catch (error) {
      // TODO: подумать о переиспользовании ошибок
      this.logger.error(`Не удалось отправить набор стикеров пользователю ${user.vkId}`);
    }

    // NOTE:
    // Выдаем достижение пользователю за чек
    const giftAchievementsIds = user.withReceipt
      ? [teamAchievement, receiptAchievement]
      : [teamAchievement];

    // NOTE:
    // Выдаем достижения пользователю
    await this.achievementService.giveUserAchievement(user, giftAchievementsIds);
  }

  async updateCommand({ team }: UpdateUserTeamDto, user: UserEntity) {
    if (user.team) {
      throw UsersExceptions.TeamAlreadySelected();
    }

    await this.usersRepository.update({ vkId: user.vkId }, { team });
    await this.sendAchievementsForSelectCommand(user);

    return ApiSuccessResponse('Team selected successfully');
  }

  async updateSteps(data: UserVkSteps[]): Promise<OutputUserStepsSaved[]> {
    const [users, achievements] = await Promise.all([
      this.findByIds(data.map((a) => a.vkId)),
      this.achievementService.systemFindAchievements(),
    ]);

    const { dataToSave, dataToIgnore, dataAchievements } = calculateUserPoints(
      data,
      users,
      achievements,
    );

    await this.usersRepository.upsert(dataToSave, {
      conflictPaths: { vkId: true },
      skipUpdateIfNoValuesChanged: true,
    });

    await this.usersAchievementsRepository.insert(dataAchievements);

    // NOTE:
    // Не ждем обработку бота
    (async () => {
      // NOTE:
      // Если отвалится что-то одно из списка, то уведомления не придут всем
      // Крайне слабожизненный сценарий, только в случае больших проблем с ботом

      try {
        for (let i = 0; i < dataAchievements.length; i++) {
          const { user, achievement } = dataAchievements[i];
          await this.chatbotService.sendAchievementsNotification('updateSteps', user, [
            achievement,
          ]);
        }
      } catch (error) {
        this.logger.error(error);
      }
    })();

    return [...dataToSave, ...dataToIgnore].map((a) => ({
      userID: a.vkId,
      score: Number(a.points),
    }));
  }

  async getTeamsScores() {
    const [druidsPoints, cyborgsPoints] = await Promise.all([
      this.usersRepository.sum('points', { team: TeamType.druids }),
      this.usersRepository.sum('points', { team: TeamType.cyborgs }),
    ]);

    const teamScores = {
      druids: druidsPoints || 0,
      cyborgs: cyborgsPoints || 0,
    };

    return teamScores;
  }

  async createByVkId(vkId: number, withReceipt?: boolean) {
    const [vkUser] = await this.vkApiService.getUserProfileInfo(
      ['first_name', 'last_name'],
      [vkId],
    );

    if (!vkUser) {
      VkExceptions.Unauthorized();
    }

    return this.create({
      vkId: vkUser.id,
      lastName: vkUser.last_name,
      firstName: vkUser.first_name,
      withReceipt,
    });
  }

  async acceptReceipt({ user_id }: NotifyReceiptDto) {
    const isEnabled = await this.settingsService.getSettingsByName(SettingsName.CHECK_BACK);

    if (!isEnabled) {
      return ApiSuccessResponse('Receipt accepted successfully');
    }

    const user = await this.findByIdOrError(user_id, true);

    try {
      if (!user) {
        // NOTE:
        // Если пользователя в бд нет, то создаем его с пометкой о чеке,
        // Позже при выборе команды при наличии пометки выдадим награду за чек

        await this.createByVkId(user_id, true);
        await this.chatbotService.sendGreetingMessages(user_id, true);
      } else {
        if (user.withReceipt) return UsersExceptions.ReceiptAchievementIsAlreadyReceive();

        // NOTE:
        // Если юзер уже выбрал команду, то выдаем награду за чек и открываем ачивку
        // В ином случае просто ставим пометку что юзер отсканировал чек
        if (user.team) {
          const receiptAchievement = await this.achievementsRepository.findOne({
            where: {
              team: user.team,
              condition: { type: AchievingType.SCANNING_RECEIPT },
            },
            select: {
              id: true,
            },
          });

          await this.achievementService.giveUserAchievement(user, [receiptAchievement.id]);
        }

        await this.usersRepository.update({ vkId: user_id }, { withReceipt: true });
      }

      return ApiSuccessResponse('Receipt accepted successfully');
    } catch (error) {
      return catchSelfException(error) || UsersExceptions.AcceptReceiptIsFailed();
    }
  }
}
