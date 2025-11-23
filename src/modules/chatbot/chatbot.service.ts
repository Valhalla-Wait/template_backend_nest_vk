import { VK } from 'vk-io';
import { Repository } from 'typeorm';
import { AxiosResponse } from 'axios';
import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { InjectRepository } from '@nestjs/typeorm';

import {
  VkBotCallbackTypes,
  VkBotSendStickersResponse,
  VkBotSendMessageParamsType,
  VkBotCommandMessagesTypes,
  VkBotMenuLabelsTypes,
  VkBotMessage,
  VkBotMessageThroughLongPoll,
} from '@/modules/chatbot/types';
import envConfig from '@/config/envConfig';
import { BotWriter } from '@/modules/chatbot/lib/bot-writer';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { VkBotCallbackDto } from '@/modules/chatbot/dto/chatbot.dto';
import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';
import { AchievingType } from '@/constants/achievement-conditions';

const skipAchievementTypesList = [AchievingType.VICTORY];

@Injectable()
export class ChatbotService {
  vk: VK;

  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
    @InjectRepository(AchievementEntity)
    private readonly achievementsRepository: Repository<AchievementEntity>,
    private readonly httpService: HttpService,
  ) {
    this.vk = new VK({
      token: envConfig.chatbot.token,
    });
  }

  private readonly logger = new Logger(ChatbotService.name);

  async sendStickersByUserIds(ids: number[]) {
    return this.giveStickerPack(ids);
  }

  async sendAchievementsNotification(
    scope: string,
    { vkId }: Pick<UserEntity, 'vkId'>,
    achievements: AchievementEntity[],
  ) {
    // NOTE:
    // Обработки на ожидание метода выполняются снаружи

    try {
      for (const achievement of achievements) {
        if (skipAchievementTypesList.includes(achievement.condition.type)) continue;

        const message = BotWriter.getUnlockMaskMessage(achievement);
        await this.sendMessage(vkId, { message });
      }
    } catch (error) {
      this.logger.error(
        `[${scope}] Не удалось отправить уведомления о достижениях пользователю ${vkId}`,
      );
    }
  }

  //TODO Рабочий метод отправки, актуализировать сам запрос через firstValue
  private async giveStickerPack(id: number | number[]) {
    try {
      const userIds = Array.isArray(id) ? id : [id];

      const response: AxiosResponse<VkBotSendStickersResponse> = await this.httpService
        .get('specials.addStickers', {
          params: {
            text: '',
            user_ids: userIds,
            v: envConfig.vk.version,
            access_token: envConfig.chatbot.token,
            pack_id: envConfig.chatbot.giftStickerPack,
          },
        })
        .toPromise();

      const data: VkBotSendStickersResponse = response.data;

      // NOTE
      // Логи только на единичные действия
      if (typeof id === 'number' && data?.response?.items[0]) {
        const response = data?.response?.items[0];

        const userId = response?.user_id;
        const status = response?.is_successful;

        if (status) {
          this.logger.log(`[STICKER SEND STATUS] ${userId} ${status}`);
        } else {
          const error = response.error?.description;
          this.logger.error(`[STICKER SEND STATUS] ${userId} ${status}`);
          this.logger.error(`[STICKER SEND STATUS] ${userId} ${error}`);
        }
      }

      return data?.response?.items || [];
    } catch (e) {
      // обрабатывается снаружи
      return false;
    }
  }

  private sendMessage(id: number, params?: VkBotSendMessageParamsType) {
    return this.vk.api.messages.send({
      peer_id: id,
      random_id: Date.now(),
      ...params,
    });
  }

  async sendMessageWithCarousel(vkId: number, message: string) {
    // NOTE:
    // Обработки на ожидание метода выполняются снаружи

    try {
      await this.sendMessage(vkId, {
        message,
        template: BotWriter.getCarousel(),
      });
    } catch (e) {
      this.logger.error('sendMessageWithCarousel error');
    }
  }

  async sendGreetingMessages(vkId: number, withReceipt?: boolean) {
    await this.usersRepository.update({ vkId }, { isStartChatBot: true });

    (async () => {
      try {
        await this.sendMessage(vkId, {
          message: 'Приветствуем тебя!',
          keyboard: BotWriter.getMenu(),
        });

        await this.sendMessageWithCarousel(vkId, BotWriter.getGreeting({ withReceipt }));
      } catch (error) {
        this.logger.error('sendGreetingMessages error');
      }
    })();
  }

  async sendStickerPack(vkId: number) {
    // неблокирующая функция, которую нужно выполнить последовательно
    (async () => {
      try {
        await this.sendMessageWithCarousel(vkId, BotWriter.getStickerPacksMessage());
        await this.giveStickerPack(vkId);
      } catch (e) {
        this.logger.error('sendStickerPack error');
      }
    })();
  }

  private async validateUserMessage(userMessage: VkBotMessage, teamAlreadySelected = false) {
    if (!(Object.values(VkBotMenuLabelsTypes) as string[]).includes(userMessage.text)) {
      let template: string;

      if (!teamAlreadySelected) {
        template = BotWriter.getCarousel();
      }

      // отправка сообщения не блокирует ответ. Ошибка промиса не обработана
      this.sendMessage(userMessage.peer_id, {
        //TODO: переписать, чтобы избежать двойное прокидывание аргументов
        message: BotWriter.getUnknownMessage(teamAlreadySelected),
        template,
      });
    }
  }

  private async handleUserCommandMessage(userMessage: VkBotMessage | VkBotMessageThroughLongPoll) {
    const [command, achievementId] = userMessage.text.split(' ');

    switch (command) {
      case VkBotCommandMessagesTypes.RESTART_BOT:
        return this.usersRepository.delete({
          vkId: userMessage.peer_id,
        });

      case VkBotCommandMessagesTypes.GIVE_NEW_MASK_NOTIFY:
        async () => {
          if (!achievementId) {
            return this.sendMessage(userMessage.peer_id, {
              message: 'Не указан идентификатор достижения',
            });
          }

          const achievement = await this.achievementsRepository.findOneByOrFail({
            id: achievementId,
          });

          return this.sendAchievementsNotification(
            'handleUserCommandMessage',
            { vkId: userMessage.peer_id },
            [achievement],
          );
        };
    }
  }

  async handleTextMessage(userMessage: VkBotMessage | VkBotMessageThroughLongPoll) {
    const existUser = await this.usersRepository.findOneBy({
      vkId: userMessage.peer_id,
    });

    //! ОБРАБОТЧИК КОМАНД ДЛЯ ТЕСТИРОВАНИЯ, ПОЗЖЕ ВЫПИЛИТЬ
    if (existUser) {
      // NOTE:
      // Здесь нет смысла убирать await - исключительно dev функция

      const result = await this.handleUserCommandMessage(userMessage);
      if (result) return;
    }
    //! --------------------------------------------------

    if (!existUser || !existUser.isStartChatBot) {
      // TODO: если !existUser.isStartChatBot нам вообще нужно идти в вк за пользователем?
      // Кажется фамилия и имя уже должны быть в БД и это бесполезные действия
      // Думаю нужно идти в вк только если мы совсем не знаем пользователя

      const vkUserData = (
        await this.vk.api.users.get({
          user_ids: [userMessage.peer_id],
        })
      )[0];

      await this.usersRepository.upsert(
        {
          vkId: userMessage.peer_id,
          firstName: vkUserData.first_name,
          lastName: vkUserData.last_name,
          isCreatedChatBot: !existUser,
        },
        ['vkId'],
      );

      return this.sendGreetingMessages(userMessage.peer_id);
    } else {
      // NOTE:
      // Выше уже обработана блокирующая отправка текста из этой функции

      return this.validateUserMessage(userMessage, !!existUser.team);
    }
  }

  async handleCallback(data: VkBotCallbackDto) {
    // NOTE:
    // обработать текст можно не блокируя ответ в вк
    // самый жирный блок, в теории можно вернуть как было

    (async () => {
      try {
        if (data.type === VkBotCallbackTypes.message_new) {
          await this.handleTextMessage(data.object.message);
        }
      } catch (error) {
        this.logger.error(error);
      }
    })();
  }

  /**
   * Функция для повторной загрузки всех фото для карусели
   * в текущей реализации будет работать только локально - картинки не попадут в билд
   * Рефакторить метод не имеет смысла
   * @private
   */
  private async uploadCarouselPhotos() {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const fs = require('fs');
    const stream = fs.readFileSync('./resources/1.jpeg');
    let file = await this.vk.upload.messagePhoto({
      source: {
        value: stream,
      },
    });
    // eslint-disable-next-line no-console
    console.log('1', `${file.ownerId}_${file.id}_${file.accessKey}`);
    const stream2 = fs.readFileSync('./resources/2.jpeg');
    file = await this.vk.upload.messagePhoto({
      source: {
        value: stream2,
      },
    });
    // eslint-disable-next-line no-console
    console.log('2', `${file.ownerId}_${file.id}_${file.accessKey}`);
    const stream3 = fs.readFileSync('./resources/3.jpeg');
    file = await this.vk.upload.messagePhoto({
      source: {
        value: stream3,
      },
    });
    // eslint-disable-next-line no-console
    console.log('3', `${file.ownerId}_${file.id}_${file.accessKey}`);
  }
}
