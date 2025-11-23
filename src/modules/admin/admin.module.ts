import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminService } from '@/modules/admin/admin.service';
import { AdminController } from '@/modules/admin/admin.controller';
import { UsersModule } from '@/modules/users/users.module';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { AchievementModule } from '@/modules/achievements/achievements.module';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';
import { ChatbotModule } from '@/modules/chatbot/chatbot.module';
import { SettingsModule } from '@/modules/settings/settings.module';

@Module({
  imports: [
    UsersModule,
    ChatbotModule,
    SettingsModule,
    AchievementModule,
    TypeOrmModule.forFeature([UserEntity, UserAchievementEntity]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
