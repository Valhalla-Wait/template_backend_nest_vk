import { HttpException, HttpStatus } from '@nestjs/common';

export class UsersExceptions {
  static Unauthorized() {
    // NOTE
    // Текст ошибки такой же как UserNotFound, но статус другой
    // Используется при валидации пользовательского токена
    throw new HttpException('Пользователь не найден', HttpStatus.UNAUTHORIZED);
  }

  static UserNotFound() {
    throw new HttpException('Пользователь не найден', HttpStatus.NOT_FOUND);
  }

  static TeamAlreadySelected() {
    throw new HttpException('У пользователя уже выбрана команда', HttpStatus.CONFLICT);
  }

  static AcceptReceiptIsFailed() {
    throw new HttpException(
      'Не удалось обработать чек пользователя',
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }

  static ReceiptAchievementIsAlreadyReceive() {
    throw new HttpException('Достижение за сканирование чека уже получено', HttpStatus.CONFLICT);
  }

  static UserDeleteIsFailed() {
    throw new HttpException('Не удалось удалить пользователя', HttpStatus.INTERNAL_SERVER_ERROR);
  }
}
