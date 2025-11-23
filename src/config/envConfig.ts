class EnvConfig {
  get app() {
    return {
      port: Number(process.env.APP_PORT || 8888),
    };
  }

  get jwt() {
    return {
      userSecret: process.env.JWT_ACCESS_USER_TOKEN_SECRET,
      adminSecret: process.env.JWT_ACCESS_ADMIN_TOKEN_SECRET,
      integrationSecret: process.env.JWT_ACCESS_ADMIN_TOKEN_SECRET,

      userExpireTime: process.env.JWT_ACCESS_USER_TOKEN_EXPIRE_TIME || '30d',
      adminExpireTime: process.env.JWT_ACCESS_ADMIN_TOKEN_EXPIRE_TIME || '30d',
      integrationExpireTime: process.env.JWT_ACCESS_INTEGRATION_TOKEN_EXPIRE_TIME || '120d',
    };
  }

  get vk() {
    return {
      version: '5.199',
      baseUrl: 'https://api.vk.com/method',
      appId: process.env.VK_APP_ID,
      nftToken: process.env.VK_NFT_SERVICE_TOKEN,
      serviceToken: process.env.VK_APP_SERVICE_TOKEN,
    };
  }

  get db() {
    return {
      host: process.env.POSTGRES_HOST,
      database: process.env.POSTGRES_DB,
      username: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,

      port: Number(process.env.POSTGRES_PORT || 5432),
    };
  }

  get chatbot() {
    return {
      token: process.env.VK_BOT_TOKEN,
      secret: process.env.VK_BOT_SECRET,
      confirmation: process.env.VK_BOT_CONFIRMATION_CODE,

      whiteList: process.env.VK_BOT_WHITELIST || '',
      blackList: process.env.VK_BOT_BLACKLIST || '',

      giftStickerPack:
        Number(process.env.VK_APP_ID || 0) === 51822518
          ? 2120
          : process.env.VK_BOT_GIFT_STICKER_PACK_ID,
    };
  }

  get redis() {
    return {
      host: process.env.REDIS_HOST,
      port: process.env.REDIS_PORT,
      password: process.env.REDIS_PASSWORD,
    };
  }
}

export default new EnvConfig();
