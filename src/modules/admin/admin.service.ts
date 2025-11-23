import { Injectable } from '@nestjs/common';
import { UsersService } from '@/modules/users/users.service';
import { UsersExceptions } from '@/exceptions/users';
import { ApiSuccessResponse } from '@/common/ApiSuccessResponse';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository, SelectQueryBuilder } from 'typeorm';
import { UserEntity } from '@/modules/users/entities/user.entity';
import {
  finishedAchievements,
  usersAchievementsChoicesSelectCountQueries,
  usersSelectCountQueries,
} from '@/modules/admin/admin.constants';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';
import { AchievementId } from '@/constants/achievement-id';
import { AddSelectQueryType } from '@/modules/admin/dto/admin.out.dto';
import { TeamType } from '@/constants/team-type';
import { AchievementService } from '@/modules/achievements/achievements.service';
import { SendingStickersDto } from '@/modules/admin/dto/admin.in.dto';
import { ChatbotService } from '@/modules/chatbot/chatbot.service';
import { SettingsName } from '@/constants/settings-name';
import { SettingsService } from '@/modules/settings/settings.service';

@Injectable()
export class AdminService {
  constructor(
    private readonly usersService: UsersService,
    private readonly chatbotService: ChatbotService,
    private readonly settingsService: SettingsService,
    private readonly achievementService: AchievementService,

    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
    @InjectRepository(UserAchievementEntity)
    private readonly usersAchievementsRepository: Repository<UserAchievementEntity>,
  ) {}

  async sendingStartingAchievements() {
    const { druids, cyborgs } = await this.getUsersVkIdsByTeams();

    const druidsData: Pick<UserAchievementEntity, 'achievementId' | 'userId'>[] = druids.map(
      (userId) => ({
        userId,
        achievementId: AchievementId.MASKA_POSVYASHENIYA,
      }),
    );

    const cyborgsData: Pick<UserAchievementEntity, 'achievementId' | 'userId'>[] = cyborgs.map(
      (userId) => ({
        userId,
        achievementId: AchievementId.MASKA_INICIACII,
      }),
    );

    //
    //
    //

    let updated = 0;
    const all = [...druidsData, ...cyborgsData];

    while (all.length) {
      const part = all.splice(0, 500);

      const insert = await this.usersAchievementsRepository
        .createQueryBuilder()
        .insert()
        .values(part)
        .orIgnore()
        .execute();

      updated += insert.raw.length;
    }

    return {
      updated,
      druids: druids.length,
      cyborgs: cyborgs.length,
    };
  }

  async completeEvent() {
    await this.achievementService.giveAchievementsByFinishEvent();

    return ApiSuccessResponse('Event is successfully finished!');
  }

  async sendingStickers({ ids }: SendingStickersDto) {
    return this.chatbotService.sendStickersByUserIds(ids);
  }

  async resetEvent() {
    await this.usersAchievementsRepository.delete({
      achievementId: In(finishedAchievements),
    });

    await this.settingsService.updateSettings({
      settings: [
        {
          isEnabled: false,
          name: SettingsName.EVENT_FINISHED,
        },
      ],
    });

    return ApiSuccessResponse('Event is successfully reset');
  }

  async getUsersVkIdsByTeams() {
    const [druids, cyborgs] = (
      await Promise.all(
        Object.values(TeamType).map((team) => this.usersRepository.findBy({ team })),
      )
    ).map((team) => team.map((user) => user.vkId));

    return {
      druids,
      cyborgs,
    };
  }

  async removeUser(vkId: number) {
    const user = await this.usersService.findByIdOrError(vkId);

    try {
      await this.usersService.delete(user.vkId);

      return ApiSuccessResponse('Пользователь успешно удален');
    } catch (error) {
      return UsersExceptions.UserDeleteIsFailed();
    }
  }

  async getMetrics() {
    const usersMainQuery = this.usersRepository
      .createQueryBuilder('user')
      .select('COUNT(*)::int', 'users');

    const usersAchievementsMainQuery = this.usersAchievementsRepository
      .createQueryBuilder('userAchievement')
      .select('COUNT(*)::int', 'achievements');

    const userMetrics = await this.generateAddSelectors(
      usersMainQuery,
      usersSelectCountQueries,
    ).getRawOne();

    const usersAchievementsMetrics = await this.generateAddSelectors(usersAchievementsMainQuery, [
      ...this.getUsersAchievementsSelectCountQueries(),
      {
        // eslint-disable-next-line prettier/prettier
        query: 'COUNT(CASE WHEN userAchievement.isNftRequested = true THEN 1 END)::int as "isNftRequested(all)"',
      },
      {
        // eslint-disable-next-line prettier/prettier, max-len
        query: 'COUNT(DISTINCT CASE WHEN userAchievement.isNftRequested = true THEN userAchievement.user_id END)::int as "isNftRequested(unique)"',
      },
    ]).getRawOne();

    return { ...userMetrics, ...usersAchievementsMetrics };
  }

  private generateAddSelectors<T>(
    mainQuery: SelectQueryBuilder<T>,
    selectQueries: AddSelectQueryType[],
  ) {
    for (let i = 0; i < selectQueries.length; i++) {
      mainQuery.addSelect(selectQueries[i].query, selectQueries[i]?.alias);
    }
    return mainQuery;
  }

  private getUsersAchievementsSelectCountQueries() {
    const achievementsIds = Object.values(AchievementId);
    const queries = [];
    for (let i = 0; i < achievementsIds.length; i++) {
      queries.push({
        // eslint-disable-next-line max-len
        query: `COUNT(CASE WHEN userAchievement.achievement_id = '${achievementsIds[i]}' THEN 1 END)::int as "${achievementsIds[i]}", 
        COUNT(CASE WHEN userAchievement.achievement_id = '${achievementsIds[i]}' AND userAchievement.choice IS NOT NULL THEN 1 END)::int as "${achievementsIds[i]}(choosed)"`,
      });
    }

    return [...queries, ...usersAchievementsChoicesSelectCountQueries];
  }
}
