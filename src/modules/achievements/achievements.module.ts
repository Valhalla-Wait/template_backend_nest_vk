import { TypeOrmModule } from '@nestjs/typeorm';
import { Module, forwardRef } from '@nestjs/common';

import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';
import { AchievementService } from '@/modules/achievements/achievements.service';
import { AchievementsController } from '@/modules/achievements/achievements.controller';

import { UsersModule } from '@/modules/users/users.module';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';
import { ChatbotModule } from '@/modules/chatbot/chatbot.module';
import { VkApiModule } from '@/modules/vk/vk.module';
import { SettingsModule } from '@/modules/settings/settings.module';

@Module({
  imports: [
    VkApiModule,
    ChatbotModule,
    SettingsModule,
    forwardRef(() => UsersModule),
    TypeOrmModule.forFeature([AchievementEntity, UserAchievementEntity]),
  ],
  controllers: [AchievementsController],
  providers: [AchievementService],
  exports: [AchievementService],
})
export class AchievementModule {}
