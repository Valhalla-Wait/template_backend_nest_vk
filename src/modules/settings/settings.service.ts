import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { SettingsName } from '@/constants/settings-name';
import { SettingsEntity } from '@/modules/settings/settings.entity';
import { UpdateSettingsDto } from '@/modules/settings/dto/settings.in.dto';

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(SettingsEntity)
    private readonly settingsRepository: Repository<SettingsEntity>,
  ) {}

  async getSettingsByName(name: SettingsName) {
    const result = await this.settingsRepository.findOne({ where: { name } });
    return Boolean(result && result.isEnabled);
  }

  async getSettings() {
    const result = await this.settingsRepository.find();
    return result;
  }

  async updateSettings({ settings }: UpdateSettingsDto) {
    const result = this.settingsRepository.upsert(settings, { conflictPaths: { name: true } });
    return result;
  }
}
