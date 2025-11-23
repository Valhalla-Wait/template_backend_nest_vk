import { HttpException, HttpStatus } from '@nestjs/common';

export class AchievementsExceptions {
  static UserAchievementNotFound() {
    throw new HttpException('Достижение пользователя не найдено', HttpStatus.NOT_FOUND);
  }

  static AchievementNotFound() {
    throw new HttpException('Достижение не найдено', HttpStatus.NOT_FOUND);
  }

  static UserWithoutTeam() {
    throw new HttpException('Пользователь не выбрал команду!', HttpStatus.CONFLICT);
  }

  static UserAlreadySelectBonus() {
    throw new HttpException(
      'Пользователь уже выбрал бонус по этому достижению',
      HttpStatus.CONFLICT,
    );
  }

  static UserAlreadyRequestedNft() {
    throw new HttpException(
      'Пользователь уже сделал запрос на NFT этому достижению',
      HttpStatus.CONFLICT,
    );
  }

  static UserAlreadyReceivedAchievement(achievementsNames: string[]) {
    throw new HttpException(
      `Пользователь уже получил достижения: ${achievementsNames.join(', ')}`,
      HttpStatus.CONFLICT,
    );
  }

  static UserAchievementSendFailed() {
    throw new HttpException(
      'Не удалось выдать достижение пользователю',
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }
}
