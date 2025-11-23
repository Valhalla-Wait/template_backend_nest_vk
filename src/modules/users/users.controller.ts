import { plainToInstance } from 'class-transformer';
import { Controller, Body, Patch, Post, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import {
  UpdateUserTeamDto,
  UpdateUsersStepsDto,
  NotifyReceiptDto,
} from '@/modules/users/dto/user.in.dto';
import { OutputTeamsScores, OutputUserStepsSaved } from '@/modules/users/dto/user.out.dto';

import { ApiSuccessResponseType } from '@/common/types';
import { UsersService } from '@/modules/users/users.service';
import { UserEntity } from '@/modules/users/entities/user.entity';

import { Integration } from '@/auth/decorators/is-integration';
import { IntegrationServiceType } from '@/auth/constants';

import { User } from '@/decorators/user.decorator';
import { Cache } from '@/decorators/cache.decorator';
import Dater from '@/utils/Dater';
import { UserVkSteps } from '@/modules/users/dto/user.shared.dto';

@Controller('users')
@ApiTags('Пользователи')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('/receipt')
  @Integration(IntegrationServiceType.CHECKBACK)
  @ApiOperation({ summary: 'Уведомление о сканировании чека пользователем' })
  @ApiOkResponse({ type: ApiSuccessResponseType })
  acceptReceipt(@Body() dto: NotifyReceiptDto) {
    return this.usersService.acceptReceipt(dto);
  }

  @Patch('/steps')
  @Integration(IntegrationServiceType.STEPS)
  @ApiOperation({ summary: 'Обновление шагов пользователей' })
  @ApiOkResponse({ type: OutputUserStepsSaved, isArray: true })
  async setSteps(@Body() dto: UpdateUsersStepsDto) {
    const preparedDto: UserVkSteps[] = (dto.data || []).map((a) => ({
      ...a,
      list: a.list.map((b) => ({
        ...b,
        date: Dater.prepareIncomingDate(b.date),
      })),
    }));

    const result = await this.usersService.updateSteps(preparedDto);
    return plainToInstance(OutputUserStepsSaved, result);
  }

  @Patch('/team')
  @ApiOperation({ summary: 'Обновление команды пользователя' })
  @ApiOkResponse({ type: ApiSuccessResponseType })
  setTeam(@Body() dto: UpdateUserTeamDto, @User() user: UserEntity) {
    return this.usersService.updateCommand(dto, user);
  }

  @Get('/team/scores')
  @Cache()
  @ApiOperation({ summary: 'Получение командных баллов' })
  @ApiOkResponse({ type: OutputTeamsScores })
  async getStepsCountByCommands() {
    const result = await this.usersService.getTeamsScores();
    return plainToInstance(OutputTeamsScores, result);
  }
}
