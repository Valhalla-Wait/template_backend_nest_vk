import { runSeeder } from 'typeorm-extension';
import { plainToInstance } from 'class-transformer';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Controller, Param, Delete, ParseIntPipe, Get, Post, Body } from '@nestjs/common';

import { Admin } from '@/auth/decorators/is-admin';
import { AdminExceptions } from '@/exceptions/admin';
import { connectionSource } from '@/config/ormconfig';
import { AdminService } from '@/modules/admin/admin.service';

import { ApiSuccessResponseType } from '@/common/types';
import { ApiSuccessResponse } from '@/common/ApiSuccessResponse';

import { SendingStickersDto } from '@/modules/admin/dto/admin.in.dto';
import { OutputMetrics, OutputVkIdsByTeams } from '@/modules/admin/dto/admin.out.dto';

import SettingsSeeder from '@/database/seeds/seeders/settings.seeder';
import AchievementsSeeder from '@/database/seeds/seeders/achievements.seeder';

@Controller('admin')
@ApiTags('Администратор')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('/users/sending-starting-achievements')
  @Admin()
  @ApiOperation({ summary: 'Выдача стартовых ачивок пользователям' })
  async sendingStartingAchievements() {
    const result = await this.adminService.sendingStartingAchievements();
    return result;
  }

  @Delete('/users/:id')
  @Admin()
  @ApiOperation({ summary: 'Удалить пользователя по id' })
  @ApiOkResponse({ type: ApiSuccessResponseType })
  async removeUser(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.removeUser(id);
  }

  @Post('/users/sending-stickers')
  @Admin()
  @ApiOperation({ summary: 'Отправка стикеров пользователям' })
  async sendingStickers(@Body() dto: SendingStickersDto) {
    const result = await this.adminService.sendingStickers(dto);
    return result;
  }

  @Get('/users/list-ids')
  @Admin()
  @ApiOperation({ summary: 'Получить vkId пользователей по командам' })
  @ApiOkResponse({ type: OutputVkIdsByTeams })
  async getUsersVkIds() {
    const vkIds = await this.adminService.getUsersVkIdsByTeams();
    return plainToInstance(OutputVkIdsByTeams, vkIds);
  }

  @Get('metrics')
  @Admin()
  @ApiOperation({ summary: 'Получить метрики' })
  @ApiOkResponse({ type: OutputMetrics })
  async getMetrics() {
    const metrics = await this.adminService.getMetrics();
    //todo добавить в модель выхода новые метрики
    // return plainToInstance(OutputMetrics, metrics);
    return metrics;
  }

  @Post('/complete-event')
  @Admin()
  @ApiOperation({ summary: 'Завершить событие' })
  @ApiOkResponse({ type: ApiSuccessResponseType })
  async completeEvent() {
    return this.adminService.completeEvent();
  }

  @Delete('/reset-event')
  @Admin()
  @ApiOperation({ summary: 'Откат завершения события событие' })
  @ApiOkResponse({ type: ApiSuccessResponseType })
  async resetEvent() {
    return this.adminService.resetEvent();
  }

  @Post('seeds')
  @Admin()
  @ApiOperation({ summary: 'Запустить сиды достижений' })
  @ApiOkResponse({ type: ApiSuccessResponseType })
  async runSeeds() {
    try {
      const source = await connectionSource.initialize();

      await runSeeder(source, SettingsSeeder);
      await runSeeder(source, AchievementsSeeder);

      await source.destroy();

      return ApiSuccessResponse('Seed run successfully complete');
    } catch (e) {
      return AdminExceptions.SeedRunFailed();
    }
  }
}
