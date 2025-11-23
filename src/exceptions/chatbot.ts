import { HttpException, HttpStatus } from '@nestjs/common';

export class ChatbotExceptions {
  static Forbidden() {
    throw new HttpException('Доступ запрещен', HttpStatus.FORBIDDEN);
  }
}
