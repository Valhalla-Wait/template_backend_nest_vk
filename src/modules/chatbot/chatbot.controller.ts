import { Controller, Post, Body, UseInterceptors, HttpCode, Logger } from '@nestjs/common';
import { ApiOperation, ApiOkResponse, ApiTags } from '@nestjs/swagger';

import { VkBotCallbackTypes } from '@/modules/chatbot/types';

import { Chatbot } from '@/auth/decorators/is-chatbot';
import { ChatbotService } from '@/modules/chatbot/chatbot.service';
import { VkBotCallbackDto } from '@/modules/chatbot/dto/chatbot.dto';
import { VkBotCacheInterceptor } from '@/decorators/cache.decorator';

@Controller('chatbot')
@ApiTags('Чат бот')
export class ChatbotController {
  constructor(private readonly chatbotService: ChatbotService) {}

  private readonly logger = new Logger(ChatbotController.name);

  @Post('/')
  @Chatbot()
  @ApiOperation({ summary: 'Обработка запросов чат бота' })
  @ApiOkResponse({ schema: { default: 'ok' } })
  @UseInterceptors(VkBotCacheInterceptor)
  @HttpCode(200)
  async callback(@Body() event: VkBotCallbackDto) {
    // NOTE:
    // Если будет запрос c подтверждением, то обработчик вернет confirmation code
    // В противном случае ничего не вернет
    // И выполнит стандартную обработку сообщений

    if (event.type === VkBotCallbackTypes.confirmation) {
      return 'aa4c35e8';
    }

    (async () => {
      try {
        await this.chatbotService.handleCallback(event);
      } catch (error) {
        this.logger.error('[Api CHATBOT] this.chatbotService.handleCallback');
      }
    })();

    // NOTE:
    // Крайне важно отправлять статус именно 200 и сообщение 'ok'
    // Статус 200 зафиксирован в декораторе у метода
    // В противном случае будет спам от Callback API
    return 'ok';
  }
}
