import { HttpException, HttpStatus } from '@nestjs/common';

export class UsersEventsExceptions {
  static BonusAlreadyReceived() {
    throw new HttpException('Бонус за сегодня уже получен', HttpStatus.CONFLICT);
  }

  static NotEventTeam() {
    throw new HttpException('Сейчас не время вашей команды', HttpStatus.CONFLICT);
  }

  static EventAlreadyEnd() {
    throw new HttpException('Ивенты уже завершились или еще не начались', HttpStatus.CONFLICT);
  }

  static EventFullAlreadyEnd() {
    throw new HttpException('Ивент уже завершен', HttpStatus.CONFLICT);
  }

  static GiveBonusIsFailed() {
    throw new HttpException('Не удалось отправить бонус', HttpStatus.INTERNAL_SERVER_ERROR);
  }
}
