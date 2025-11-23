import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersModule } from '@/modules/users/users.module';
import { UserEntity } from '@/modules/users/entities/user.entity';

import { UsersEventsService } from '@/modules/events/events.service';
import { UserEventEntity } from '@/modules/events/entities/event.entity';
import { UsersEventsController } from '@/modules/events/events.controller';
import { SettingsModule } from '@/modules/settings/settings.module';

@Module({
  imports: [SettingsModule, TypeOrmModule.forFeature([UserEventEntity, UserEntity]), UsersModule],
  controllers: [UsersEventsController],
  providers: [UsersEventsService],
})
export class UsersEventsModule {}
