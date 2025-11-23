import { plainToInstance } from 'class-transformer';
import { Controller, Post, Get } from '@nestjs/common';
import { UsersEventsService } from '@/modules/events/events.service';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { OutputUserWithAwardedPoints } from '@/common/dto';
import { OutputCurrentEventTeam } from '@/modules/events/dto/events.out.dto';

import { User } from '@/decorators/user.decorator';
import { UserEntity } from '@/modules/users/entities/user.entity';

@Controller('events')
@ApiTags('Командные события')
export class UsersEventsController {
  constructor(private readonly usersEventsService: UsersEventsService) {}

  @Post('/check')
  @ApiOperation({ summary: 'Проверка или получение бонуса от текущего командного события' })
  @ApiOkResponse({ type: OutputUserWithAwardedPoints })
  async checkTodayEvent(@User() user: UserEntity) {
    const result = await this.usersEventsService.checkUserTodayEvent(user);
    return plainToInstance(OutputUserWithAwardedPoints, result);
  }

  @Get('/current')
  @ApiOperation({ summary: 'Получение информации о команде текущего события' })
  @ApiOkResponse({ type: OutputCurrentEventTeam })
  getCurrentEvent() {
    const result = this.usersEventsService.getCurrentEventTeam();
    return plainToInstance(OutputCurrentEventTeam, result);
  }
}
