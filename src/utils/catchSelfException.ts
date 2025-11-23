import { HttpException } from '@nestjs/common';

export const catchSelfException = (error: unknown) => {
  if (error instanceof HttpException) {
    return {
      statusCode: error.getStatus(),
      message: error.getResponse(),
    };
  }
};
