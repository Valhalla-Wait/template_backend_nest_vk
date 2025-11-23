import { HttpException, HttpStatus } from '@nestjs/common';

export class AdminExceptions {
  static FinishedAchievementsAlreadyGive() {
    throw new HttpException(
      'Достижения уже были выданы победителям и участникам',
      HttpStatus.CONFLICT,
    );
  }

  static SeedRunFailed() {
    throw new HttpException('Seed run failed', HttpStatus.INTERNAL_SERVER_ERROR);
  }

  static AchievementsNotFound() {
    throw new HttpException('Достижение победителей и участников не найдены', HttpStatus.NOT_FOUND);
  }
}
