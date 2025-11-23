import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';

import { UserEntity } from '@/modules/users/entities/user.entity';
import { ChatbotController } from '@/modules/chatbot/chatbot.controller';

import { ChatbotService } from '@/modules/chatbot/chatbot.service';
import { LongPollService } from '@/modules/chatbot/longpoll.service';
import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';
import envConfig from '@/config/envConfig';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, AchievementEntity]),
    HttpModule.register({
      baseURL: envConfig.vk.baseUrl,
    }),
  ],
  controllers: [ChatbotController],
  providers: [ChatbotService, LongPollService],
  exports: [ChatbotService],
})
export class ChatbotModule {}
