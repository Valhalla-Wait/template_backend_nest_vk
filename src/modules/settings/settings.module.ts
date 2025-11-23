import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SettingsEntity } from '@/modules/settings/settings.entity';
import { SettingsService } from '@/modules/settings/settings.service';
import { SettingsController } from '@/modules/settings/settings.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SettingsEntity])],
  providers: [SettingsService],
  controllers: [SettingsController],
  exports: [SettingsService],
})
export class SettingsModule {}
