import { plainToInstance } from 'class-transformer';
import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { User } from '@/decorators/user.decorator';
import { OutputUser } from '@/common/dto';

import { UserEntity } from '@/modules/users/entities/user.entity';
import { AchievementService } from '@/modules/achievements/achievements.service';

import { AchievementChoiceDto } from '@/modules/achievements/dto/achievements.in.dto';
import { OutputAchievementDto } from '@/modules/achievements/dto/achievements.out.dto';

@Controller('achievements')
@ApiTags('Достижения')
export class AchievementsController {
  constructor(private readonly achievementsService: AchievementService) {}

  @Get()
  @ApiOperation({
    summary: 'Получить список достижений',
    description: 'Достижения достаются по команде пользователя',
  })
  @ApiOkResponse({ type: OutputAchievementDto })
  findUserAchievements(@User() user: UserEntity) {
    return this.achievementsService.findUserAchievements(user);
  }

  @Post('/:id')
  @ApiOperation({ summary: 'Совершить выбор бонуса пользовательского достижения' })
  @ApiOkResponse({ type: OutputUser })
  async setUserAchievementChoice(
    @User() user: UserEntity,
    @Body() dto: AchievementChoiceDto,
    @Param('id') id: string,
  ) {
    const result = await this.achievementsService.setUserAchievementChoice(user, id, dto);
    return plainToInstance(OutputUser, result);
  }

  @Post('/:id/nft')
  @ApiOperation({ summary: 'Совершить запрос на получение пользовательского NFT достижения' })
  @ApiOkResponse({ type: OutputUser })
  async setUserAchievementNft(@User() user: UserEntity, @Param('id') id: string) {
    const result = await this.achievementsService.setUserAchievementNft(user, id);
    return plainToInstance(OutputUser, result);
  }
}
