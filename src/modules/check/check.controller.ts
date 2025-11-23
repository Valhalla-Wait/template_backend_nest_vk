import { HealthCheck } from '@nestjs/terminus';
import { Controller, Get } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { Public } from '@/auth/decorators/is-public';
import { CheckService } from '@/modules/check/check.service';
import { OutputCheckInfo, OutputCheckReady, OutputCheckTimezone } from '@/app.dto';
import { getReleaseInfoOrError } from '@/utils/getReleaseInfo';

@Controller('check')
@ApiTags('Проверки')
export class CheckController {
  constructor(private readonly checkService: CheckService) {}

  @Get('/ready')
  @Public()
  @HealthCheck()
  @ApiOperation({ summary: 'Проверка работоспособности сервисов' })
  @ApiOkResponse({ type: OutputCheckReady })
  async checkReady() {
    const result = await this.checkService.checkStatus();
    return plainToInstance(OutputCheckReady, result);
  }

  @Get('/info')
  @Public()
  @ApiOperation({ summary: 'Получение краткой информации о релизе' })
  @ApiOkResponse({ type: OutputCheckInfo })
  async getInfo() {
    const result = await getReleaseInfoOrError();
    return plainToInstance(OutputCheckInfo, result);
  }

  @Get('/timezone')
  @Public()
  @ApiOperation({ summary: 'Получение информации о таймзоне сервера' })
  @ApiOkResponse({ type: OutputCheckTimezone })
  public getTimezone() {
    const result = this.checkService.getTimezone();
    return plainToInstance(OutputCheckTimezone, result);
  }
}
