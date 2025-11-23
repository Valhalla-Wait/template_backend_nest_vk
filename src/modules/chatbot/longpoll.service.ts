import { Inject, Injectable } from '@nestjs/common';
import { VK } from 'vk-io';
import envConfig from '@/config/envConfig';
import { ChatbotService } from '@/modules/chatbot/chatbot.service';

@Injectable()
export class LongPollService {
  vk: VK;

  constructor(@Inject(ChatbotService) private readonly chatbotService: ChatbotService) {
    this.vk = new VK({
      token: envConfig.chatbot.token,
    });
    try {
      this.startBot();
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error);
    }
  }

  private async startBot() {
    // Если есть переменная BOT_CONFIRMATION, значит используется CallbackAPI
    if (!envConfig.chatbot.confirmation) {
      this.vk.updates.on('message_new', async (context) => {
        if (!this.checkNeedIgnore(context.peerId)) {
          await this.chatbotService.handleTextMessage({
            peer_id: context.peerId,
            text: context?.text,
          });
        }
      });
      await this.vk.updates.start();
    }
  }

  private checkNeedIgnore(peerId: number) {
    const whitelist = envConfig.chatbot.whiteList.split(',').filter(Boolean).map(Number);
    const blacklist = envConfig.chatbot.blackList.split(',').filter(Boolean).map(Number);

    if (whitelist.length) {
      return !whitelist.includes(peerId);
    }

    return blacklist.includes(peerId);
  }
}
