import envConfig from '@/config/envConfig';

// Дока для фото: https://dev.vk.com/ru/api/bots/development/messages?ref=old_portal#%D0%97%D0%B0%D0%B3%D1%80%D1%83%D0%B7%D0%BA%D0%B0%20%D1%84%D0%BE%D1%82%D0%BE%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D0%B8
// см второй пункт - загрузка в скрытый альбом сообщества
const photoIds = [
  '-10846501_457268537_23ce0c45d0b984ac7a',
  '-10846501_457268538_6cbd472afb6962642c',
  '-10846501_457268539_64bbb2bfa7a6da35c6',
];

const description = 'В вызове AXE';

const title = 'Открой стикеры и ачивки!';

const buttons = [
  {
    action: {
      type: 'open_link',
      label: 'Открыть',
      link: `https://vk.com/app${envConfig.vk.appId}`,
    },
  },
];

const getCarouselElements = () => {
  return photoIds.map((photo_id) => ({
    title,
    description,
    photo_id,
    buttons,
  }));
};

export const carouselElements = getCarouselElements();
