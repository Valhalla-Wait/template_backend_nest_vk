import { TestInjects } from '@test/types/test.types';
import { generateTestModule } from '@test/utils/generateModule';
import { UsersEventsService } from '@/modules/events/events.service';
import { TeamType } from '@/constants/team-type';
import { testUser } from '@test/tests/services/users.test';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { Repository } from 'typeorm';

const eventDate = { date: '13.02.2024', team: TeamType.cyborgs, bonus: 50 };
export let testCurrentEventDate = eventDate;

describe('EventsService', () => {
  let eventsService: UsersEventsService;
  let usersRepository: Repository<UserEntity>;

  const injects: TestInjects = {
    eventsService,
    usersRepository,
  };

  beforeEach(async () => {
    await generateTestModule(injects);
  });

  it('[GET CURRENT EVENT TEAM] should return event team', async () => {
    const result = injects.eventsService.getCurrentEventTeam();
    expect(result).toEqual({ team: testCurrentEventDate.team });
  });

  it('[GET CURRENT EVENT TEAM] should throw error about finish events', () => {
    testCurrentEventDate = null;

    expect(() => injects.eventsService.getCurrentEventTeam()).toThrow(
      'Ивенты уже завершились или еще не начались',
    );
  });

  it('[CHECK USER TODAY EVENT] should throw error about user team is not event team', async () => {
    testCurrentEventDate = eventDate;

    const userWithNotEventTeam = injects.usersRepository.create({
      ...testUser,
      team: TeamType.druids,
    });

    const result = injects.eventsService.checkUserTodayEvent(userWithNotEventTeam);
    await expect(result).rejects.toThrow('Сейчас не время вашей команды');
  });

  it('[CHECK USER TODAY EVENT] should throw error about user already received bonus', async () => {
    const userWithEventTeam = injects.usersRepository.create({
      ...testUser,
      team: TeamType.cyborgs,
    });

    const result = injects.eventsService.checkUserTodayEvent(userWithEventTeam);
    await expect(result).rejects.toThrow('Бонус за сегодня уже получен');
  });

  it('[CHECK USER TODAY EVENT] should throw error about finish events', async () => {
    testCurrentEventDate = null;

    const result = injects.eventsService.checkUserTodayEvent(testUser);
    await expect(result).rejects.toThrow('Ивенты уже завершились или еще не начались');
  });
});
