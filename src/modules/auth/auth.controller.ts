import { plainToInstance } from 'class-transformer';
import { Controller, Post, Body, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { OutputUser } from '@/common/dto';
import { AuthDto } from '@/modules/auth/dto/auth.in.dto';
import { OutputAuth } from '@/modules/auth/dto/auth.out.dto';

import { User } from '@/decorators/user.decorator';
import { Public } from '@/auth/decorators/is-public';
import { AuthService } from '@/modules/auth/auth.service';
import { UserEntity } from '@/modules/users/entities/user.entity';

@Controller('auth')
@ApiTags('Авторизация')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post()
  @Public()
  @ApiOperation({ summary: 'Авторизация/регистрация пользователя в системе' })
  @ApiOkResponse({ type: OutputAuth })
  async auth(@Body() data: AuthDto) {
    const result = await this.authService.auth(data);
    return plainToInstance(OutputAuth, result);
  }

  @Get('/me')
  @ApiOperation({ summary: 'Получить информацию о пользователе' })
  @ApiOkResponse({ type: OutputUser })
  getInfo(@User() user: UserEntity) {
    return plainToInstance(OutputUser, user);
  }
}
