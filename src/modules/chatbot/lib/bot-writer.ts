/* eslint-disable max-len */
import { Keyboard } from 'vk-io';

import { carouselElements } from '@/modules/chatbot/chatbot.constants';
import { VkBotMenuLabelsTypes } from '@/modules/chatbot/types';
import envConfig from '@/config/envConfig';
import { getTextWithLineBreak } from '@/utils/getTextWithLineBreak';
import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';
import { AchievingType } from '@/constants/achievement-conditions';

export class BotWriter {
  static getUnknownMessage(teamAlreadySelected: boolean) {
    return getTextWithLineBreak(
      teamAlreadySelected
        ? [
            'Не понимаю ☹',
            '',
            'Если у вас технические проблемы, то обратитесь в поддержку ВКонтакте - https://vk.com/help',
          ]
        : [
            'Не понимаю тебя',
            'Выбери Силу Джунглей или Силу Технологий в вызове! Получи стикерпак и первую маску!',
          ],
    );
  }

  static getGreeting({ withReceipt } = { withReceipt: false }) {
    return getTextWithLineBreak([
      withReceipt
        ? 'Чек с покупкой AXE открывает тебе маску героя!'
        : 'Хочешь принять участие в эпичном вызове в VK Шагах и решить судьбу вызова Сил Джунглей и Сил Технологий?',
      '',
      'Переходи по ссылке и выбирай свою сторону!',
      withReceipt
        ? 'За это ты получишь набор бесплатных стикеров AXE и две маски героя AXE, которые можно превратить в NFT.'
        : 'За это ты получишь набор бесплатных стикеров AXE и первую маску героя, которую можно превратить в NFT, а также получить первый игровой бонус!',
      '',
      'Присоединяйся скорее!',
    ]);
  }

  static getStickerPacksMessage() {
    return getTextWithLineBreak([
      'Держи набор стикеров AXE за выбор стороны вызова!',
      '',
      'Открывай новые маски за достижения, прокачивай своего героя, и помоги своей команде дойти до победы!',
    ]);
  }

  static getUnlockMaskMessage(achievement: AchievementEntity) {
    return getTextWithLineBreak([
      `Тебе открылась новая маска - ${achievement.name} ${
        AchievingType.SCANNING_RECEIPT === achievement.condition.type
          ? 'за чек с покупкой AXE!'
          : ''
      }`,
      '',
      'Не забудь назначить ей улучшения для своего героя!',
    ]);
  }

  static getMenu() {
    return Keyboard.builder()
      .urlButton({
        label: VkBotMenuLabelsTypes.OPEN_APP,
        url: `https://vk.com/app${envConfig.vk.appId}`,
        payload: {
          userOpenEpicCall: true,
        },
      })
      .row()
      .urlButton({
        label: VkBotMenuLabelsTypes.FAQ,
        url: `https://vk.com/app${envConfig.vk.appId}/#path=%2Ffaq`,
      })
      .row()
      .urlButton({
        label: VkBotMenuLabelsTypes.BUY,
        url: 'https://www.ozon.ru/highlight/axe-1347465/?utm_source=VK_initiative&utm_medium=Display&utm_campaign=vendor_org_120480_Unilever-Axe-IronManVK-SP-MC-FebMar24&utm_term=3_All.14-80_Socdem_2pd_AW&utm_content=ChatBot',
      })
      .row()
      .oneTime(false);
  }

  static getCarousel() {
    return JSON.stringify({
      type: 'carousel',
      elements: carouselElements,
    });
  }
}
