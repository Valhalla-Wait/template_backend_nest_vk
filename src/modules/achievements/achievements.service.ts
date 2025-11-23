import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { HttpException, HttpStatus, Inject, Injectable, Logger, forwardRef } from '@nestjs/common';

import Dater from '@/utils/Dater';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';

import { AchievementsExceptions } from '@/exceptions/achievements';
import { AchievementChoiceDto } from '@/modules/achievements/dto/achievements.in.dto';

import { UsersService } from '@/modules/users/users.service';
import { ChatbotService } from '@/modules/chatbot/chatbot.service';
import { TeamType } from '@/constants/team-type';
import { AchievementId } from '@/constants/achievement-id';
import { AdminExceptions } from '@/exceptions/admin';
import { VkApiService } from '@/modules/vk/api.service';
import { SettingsName } from '@/constants/settings-name';
import { SettingsService } from '@/modules/settings/settings.service';
import { AchievingType } from '@/constants/achievement-conditions';

@Injectable()
export class AchievementService {
  constructor(
    @InjectRepository(AchievementEntity)
    private readonly achievementsRepository: Repository<AchievementEntity>,
    @InjectRepository(UserAchievementEntity)
    private readonly usersAchievementsRepository: Repository<UserAchievementEntity>,

    @Inject(forwardRef(() => SettingsService))
    private readonly settingsService: SettingsService,
    @Inject(forwardRef(() => VkApiService))
    private readonly vkService: VkApiService,
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,
    @Inject(forwardRef(() => ChatbotService))
    private readonly chatbotService: ChatbotService,
  ) {}

  private readonly logger = new Logger(AchievementService.name);

  async systemFindAchievements() {
    return this.achievementsRepository.find();
  }

  async findUserAchievements(user: UserEntity) {
    if (!user.team) {
      throw new HttpException('У пользователя не выбрана команда', HttpStatus.FORBIDDEN);
    }

    const result = await this.achievementsRepository.find({ where: { team: user.team } });
    const isFinishedEvent = await this.settingsService.getSettingsByName(
      SettingsName.EVENT_FINISHED,
    );

    if (!isFinishedEvent) {
      return result.filter((a) => a.condition.type !== AchievingType.VICTORY);
    }

    return result;
  }

  async giveUserAchievement(user: UserEntity, achievementsIds: string[]) {
    if (!user.team) {
      return AchievementsExceptions.UserWithoutTeam();
    }

    const achievements = await this.achievementsRepository.find({
      where: {
        team: user.team,
        id: In(achievementsIds),
      },
    });

    const onlyNewAchievements = achievements.filter(
      (a) => !user.achievements.find((b) => b.achievementId === a.id),
    );

    const dataAchievements = onlyNewAchievements.map((a) => ({
      userId: user.vkId,
      achievementId: a.id,
    }));

    await this.usersAchievementsRepository.insert(dataAchievements);

    // NOTE:
    // Не ждем обработку бота
    (async () => {
      try {
        await this.chatbotService.sendAchievementsNotification(
          'giveUserAchievement',
          user,
          onlyNewAchievements,
        );
      } catch (error) {
        this.logger.error(error);
      }
    })();
  }

  private getFinishedAchievementsIds() {
    return {
      [TeamType.cyborgs]: AchievementId.MASKA_DOSTIGATORA,
      [TeamType.druids]: AchievementId.MASKA_TYSYACHA_AROMATOV,
    };
  }

  private async checkAlreadyEventFinishedOrError() {
    const result = await this.settingsService.getSettingsByName(SettingsName.EVENT_FINISHED);

    if (result) return AdminExceptions.FinishedAchievementsAlreadyGive();
  }

  private async checkAchievementsExistOrError(ids: AchievementId[]) {
    const result = await this.achievementsRepository.findBy({
      id: In(Object.values(ids)),
    });

    if (result.length !== ids.length) {
      return AdminExceptions.AchievementsNotFound();
    }
  }

  async giveAchievementsByFinishEvent() {
    const finishAchievementsIds = this.getFinishedAchievementsIds();

    await this.checkAlreadyEventFinishedOrError();
    await this.checkAchievementsExistOrError(Object.values(finishAchievementsIds));

    await this.usersAchievementsRepository.query(`
      INSERT INTO users_achievements(user_id, achievement_id)
      SELECT vk_id, '${finishAchievementsIds[TeamType.cyborgs]}' 
      FROM users WHERE team = '${TeamType.cyborgs}'
    `);

    await this.usersAchievementsRepository.query(`
      INSERT INTO users_achievements(user_id, achievement_id)
      SELECT vk_id, '${finishAchievementsIds[TeamType.druids]}' 
      FROM users WHERE team = '${TeamType.druids}'
    `);

    await this.settingsService.updateSettings({
      settings: [
        {
          isEnabled: true,
          name: SettingsName.EVENT_FINISHED,
        },
      ],
    });
  }

  async findUserAchievementOrError(user: UserEntity, achievementId: string) {
    const achievement = await this.usersAchievementsRepository.findOne({
      where: { userId: user.vkId, achievementId: achievementId },
      relations: { achievement: true },
    });

    if (!achievement) {
      AchievementsExceptions.UserAchievementNotFound();
    }

    return achievement;
  }

  async setUserAchievementChoice(
    user: UserEntity,
    achievementId: string,
    dto: AchievementChoiceDto,
  ) {
    const achievement = await this.findUserAchievementOrError(user, achievementId);

    if (achievement.choice) {
      return AchievementsExceptions.UserAlreadySelectBonus();
    }

    await this.usersAchievementsRepository.update(
      { achievementId: achievement.achievementId, userId: user.vkId },
      {
        choice: dto.choice,
        date: Dater.getMoscowTimeStamp(),
      },
    );

    return this.usersService.findByIdOrError(user.vkId);
  }

  async setUserAchievementNft(user: UserEntity, achievementId: string) {
    const isEnabled = await this.settingsService.getSettingsByName(SettingsName.NFT);

    if (!isEnabled) {
      throw new HttpException('Функционал NFT не включен', HttpStatus.FORBIDDEN);
    }

    const achievement = await this.findUserAchievementOrError(user, achievementId);

    if (achievement.isNftRequested) {
      return AchievementsExceptions.UserAlreadyRequestedNft();
    }

    await this.vkService.callAchievementNftRequest(user.vkId, achievement.achievement.externalId);

    await this.usersAchievementsRepository.update(
      { achievementId: achievement.achievementId, userId: user.vkId },
      { isNftRequested: true },
    );

    return this.usersService.findByIdOrError(user.vkId);
  }
}
