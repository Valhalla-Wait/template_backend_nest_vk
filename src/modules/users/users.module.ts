import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { VkApiModule } from '@/modules/vk/vk.module';
import { ChatbotModule } from '@/modules/chatbot/chatbot.module';
import { SettingsModule } from '@/modules/settings/settings.module';
import { AchievementModule } from '@/modules/achievements/achievements.module';

import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';

import { UsersService } from '@/modules/users/users.service';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { UsersController } from '@/modules/users/users.controller';

@Module({
  imports: [
    VkApiModule,
    ChatbotModule,
    SettingsModule,
    AchievementModule,
    TypeOrmModule.forFeature([UserEntity, UserAchievementEntity, AchievementEntity]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
