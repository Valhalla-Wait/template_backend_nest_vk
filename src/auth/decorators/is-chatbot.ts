import { IS_CHATBOT_KEY } from '@/auth/constants';
import { ValidateCallbackSecretGuard } from '@/auth/guards/validateCallbackSecret.guard';
import { SetMetadata, UseGuards, applyDecorators } from '@nestjs/common';

export function Chatbot() {
  return applyDecorators(SetMetadata(IS_CHATBOT_KEY, true), UseGuards(ValidateCallbackSecretGuard));
}
