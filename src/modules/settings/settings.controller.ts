import { plainToInstance } from 'class-transformer';
import { Body, Controller, Get, Patch } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { Admin } from '@/auth/decorators/is-admin';
import { Public } from '@/auth/decorators/is-public';
import { Cache } from '@/decorators/cache.decorator';

import { SettingsService } from '@/modules/settings/settings.service';
import { UpdateSettingsDto } from '@/modules/settings/dto/settings.in.dto';
import { OutputSettingsDto } from '@/modules/settings/dto/settings.out.dto';

@Controller('settings')
@ApiTags('Настройки')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get('/')
  @Public()
  @Cache(15)
  @ApiOperation({ summary: 'Получить информацию о настройках сервиса' })
  @ApiOkResponse({ type: OutputSettingsDto })
  async getSettings() {
    const result = await this.settingsService.getSettings();
    const settings = Object.fromEntries(result.map((a) => [a.name, a.isEnabled]));
    return plainToInstance(OutputSettingsDto, { settings });
  }

  @Patch('/')
  @Admin()
  @ApiOperation({ summary: 'Обновить информацию о настройках сервиса' })
  @ApiOkResponse({ type: OutputSettingsDto })
  async updateSettings(@Body() dto: UpdateSettingsDto) {
    await this.settingsService.updateSettings(dto);
    return this.getSettings();
  }
}
