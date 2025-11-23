import { Repository } from 'typeorm';

import { VkApiService } from '@/modules/vk/api.service';
import { UsersService } from '@/modules/users/users.service';
import { ChatbotService } from '@/modules/chatbot/chatbot.service';
import { AchievementService } from '@/modules/achievements/achievements.service';

import { UserEntity } from '@/modules/users/entities/user.entity';
import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';
import { UsersEventsService } from '@/modules/events/events.service';

export type TestInjects = Partial<{
  usersService: UsersService;
  vkApiService: VkApiService;
  chatbotService: ChatbotService;
  achievementService: AchievementService;
  eventsService: UsersEventsService;

  usersRepository: Repository<UserEntity>;
  userAchievementEntityRepository: Repository<UserAchievementEntity>;
  achievementsRepository: Repository<AchievementEntity>;
}>;
