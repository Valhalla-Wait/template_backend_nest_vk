import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import TypeOrmConfigService from '@/config/ormconfig';

import { RedisProvider } from '@/providers/redis.provider';

import { AuthModule } from '@/modules/auth/auth.module';
import { CheckModule } from '@/modules/check/check.module';
import { UsersModule } from '@/modules/users/users.module';
import { ChatbotModule } from '@/modules/chatbot/chatbot.module';
import { AchievementModule } from '@/modules/achievements/achievements.module';
import { UsersEventsModule } from '@/modules/events/events.module';
import { AdminModule } from '@/modules/admin/admin.module';
import { SettingsModule } from '@/modules/settings/settings.module';

@Module({
  imports: [
    RedisProvider,
    TypeOrmModule.forRootAsync({
      useClass: TypeOrmConfigService,
    }),

    CheckModule,

    AuthModule,
    AdminModule,
    UsersModule,
    ChatbotModule,
    SettingsModule,
    AchievementModule,
    UsersEventsModule,
  ],
})
export class AppModule {}
