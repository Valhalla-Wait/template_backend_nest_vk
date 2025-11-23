import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Inject, Injectable, forwardRef } from '@nestjs/common';

import { UserEntity } from '@/modules/users/entities/user.entity';
import { UserEventEntity } from '@/modules/events/entities/event.entity';

import Dater from '@/utils/Dater';
import { UsersEventsExceptions } from '@/exceptions/events';
import { UsersService } from '@/modules/users/users.service';
import { eventDates } from '@/modules/events/events.constants';
import { SettingsService } from '@/modules/settings/settings.service';
import { SettingsName } from '@/constants/settings-name';

@Injectable()
export class UsersEventsService {
  constructor(
    @Inject(forwardRef(() => SettingsService))
    private readonly settingsService: SettingsService,
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
    @InjectRepository(UserEventEntity)
    private readonly usersEventsRepository: Repository<UserEventEntity>,
  ) {}

  private getNowEvent() {
    const date = Dater.getNow();
    return eventDates.find((a) => a.date === date);
  }

  private getTodayUserEvent(user: UserEntity, date: string) {
    return this.usersEventsRepository.findOneBy({
      date,
      user: { vkId: user.vkId },
    });
  }

  private async setUserEvent(user: UserEntity, event: (typeof eventDates)[0]) {
    try {
      await this.usersRepository.manager.transaction(async (manager) => {
        await manager
          .getRepository(UserEventEntity)
          .createQueryBuilder()
          .insert()
          .values({ user, date: event.date, bonus: event.bonus })
          .execute();

        await manager
          .getRepository(UserEntity)
          .increment({ vkId: user.vkId }, 'points', event.bonus);
      });

      const currentUser = await this.usersService.findByIdOrError(user.vkId);

      return {
        ...currentUser,
        awardedPoints: event.bonus,
      };
    } catch (error) {
      return UsersEventsExceptions.GiveBonusIsFailed();
    }
  }

  async checkUserTodayEvent(user: UserEntity) {
    const isFinishedEvent = await this.settingsService.getSettingsByName(
      SettingsName.EVENT_FINISHED,
    );

    if (isFinishedEvent) {
      return UsersEventsExceptions.EventFullAlreadyEnd();
    }

    const currentEvent = this.getNowEvent();

    if (!currentEvent) {
      return UsersEventsExceptions.EventAlreadyEnd();
    }

    if (currentEvent.team !== user.team) {
      return UsersEventsExceptions.NotEventTeam();
    }

    const todayBonus = await this.getTodayUserEvent(user, currentEvent.date);

    if (todayBonus) {
      return UsersEventsExceptions.BonusAlreadyReceived();
    }

    return this.setUserEvent(user, currentEvent);
  }

  getCurrentEventTeam() {
    const currentEventDate = this.getNowEvent();

    if (!currentEventDate) {
      return UsersEventsExceptions.EventAlreadyEnd();
    }

    return { team: currentEventDate.team };
  }
}
