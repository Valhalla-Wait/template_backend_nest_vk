import envConfig from '@/config/envConfig';
import { ChatbotExceptions } from '@/exceptions/chatbot';
import { VkBotCallbackDto } from '@/modules/chatbot/dto/chatbot.dto';
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

const botSecret = envConfig.chatbot.secret;

@Injectable()
export class ValidateCallbackSecretGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest().body as VkBotCallbackDto;

    const secret = req.secret;

    if ([botSecret, secret, botSecret === secret].some((a) => !a)) {
      ChatbotExceptions.Forbidden();
    }

    return true;
  }
}
