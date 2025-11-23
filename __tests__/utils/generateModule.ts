import { Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TestingModule, Test } from '@nestjs/testing';

import { VkApiService } from '@/modules/vk/api.service';
import { UsersService } from '@/modules/users/users.service';
import { ChatbotService } from '@/modules/chatbot/chatbot.service';
import { AchievementService } from '@/modules/achievements/achievements.service';

import { UserEntity } from '@/modules/users/entities/user.entity';
import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';

import { TestInjects } from '@test/types/test.types';
import { unknownUserMessageBotWarning } from '@test/tests/services/chatbot.test';
import { UsersEventsService } from '@/modules/events/events.service';
import { testCurrentEventDate } from '@test/tests/services/events.test';

const baseRepository = {
  save: jest.fn(),
  update: jest.fn(),
  create: jest.fn(),
  findOne: jest.fn(),
};

const mocks = {
  defaultRepository: baseRepository,
  usersRepository: {
    ...baseRepository,
    create: jest.fn((data) => data as UserEntity),
  },
  services: {
    vkApi: {
      create: jest.fn(),
      getUserProfileInfo: jest.fn(),
    },
    chatbot: {
      sendStickerPack: jest.fn(),
      sendGreetingMessages: jest.fn(),
      sendAchievementsNotification: jest.fn(),

      sendMessage: jest.fn(() => unknownUserMessageBotWarning),
      validateUserMessage: ChatbotService.prototype['validateUserMessage'],
    },
    achievements: {
      systemFindAchievements: jest.fn(),
      giveUserAchievement: jest.fn(),
    },
    events: {
      getTodayUserEvent: jest.fn(() => true),
      getNowEvent: jest.fn(() => testCurrentEventDate),
      getCurrentEventTeam: UsersEventsService.prototype['getCurrentEventTeam'],
      checkUserTodayEvent: UsersEventsService.prototype['checkUserTodayEvent'],
    },
  },
};

export const generateTestModule = async (injects: TestInjects) => {
  const module: TestingModule = await Test.createTestingModule({
    providers: [
      UsersService,
      {
        provide: getRepositoryToken(UserEntity),
        useValue: mocks.usersRepository,
      },
      {
        provide: getRepositoryToken(AchievementEntity),
        useValue: mocks.defaultRepository,
      },
      {
        provide: getRepositoryToken(UserAchievementEntity),
        useValue: mocks.defaultRepository,
      },
      {
        provide: ChatbotService,
        useValue: mocks.services.chatbot,
      },
      {
        provide: AchievementService,
        useValue: mocks.services.achievements,
      },
      {
        provide: VkApiService,
        useValue: mocks.services.vkApi,
      },
      {
        provide: UsersEventsService,
        useValue: mocks.services.events,
      },
    ],
  }).compile();

  injects.usersRepository = module.get<Repository<UserEntity>>(getRepositoryToken(UserEntity));
  injects.userAchievementEntityRepository = module.get<Repository<UserAchievementEntity>>(
    getRepositoryToken(UserAchievementEntity),
  );
  injects.achievementsRepository = module.get<Repository<AchievementEntity>>(
    getRepositoryToken(AchievementEntity),
  );

  injects.usersService = module.get<UsersService>(UsersService);
  injects.vkApiService = module.get<VkApiService>(VkApiService);
  injects.achievementService = module.get<AchievementService>(AchievementService);
  injects.chatbotService = module.get<ChatbotService>(ChatbotService);
  injects.eventsService = module.get<UsersEventsService>(UsersEventsService);
};
