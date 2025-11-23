import { HttpException, HttpStatus } from '@nestjs/common';

export class VkExceptions {
  static Unauthorized() {
    throw new HttpException('Пользователь не авторизован в VK ID.', HttpStatus.UNAUTHORIZED);
  }

  static UnprocessableEntity(errorMessage: string) {
    throw new HttpException(errorMessage, HttpStatus.UNPROCESSABLE_ENTITY);
  }
}
