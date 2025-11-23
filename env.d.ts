declare namespace NodeJS {
  type ProcessEnv = {
    APP_PORT: string;

    POSTGRES_DB: string;
    POSTGRES_HOST: string;
    POSTGRES_PORT: string;
    POSTGRES_USER: string;
    POSTGRES_PASSWORD: string;

    REDIS_HOST: string;
    REDIS_PORT: string;
    REDIS_PASSWORD: string;

    JWT_ACCESS_USER_TOKEN_SECRET: string;
    JWT_ACCESS_ADMIN_TOKEN_SECRET: string;
    JWT_ACCESS_INTEGRATION_TOKEN_SECRET: string;

    JWT_ACCESS_USER_TOKEN_EXPIRE_TIME: string;
    JWT_ACCESS_ADMIN_TOKEN_EXPIRE_TIME: string;
    JWT_ACCESS_INTEGRATION_TOKEN_EXPIRE_TIME: string;

    VK_NFT_SERVICE_TOKEN: string;
    VK_APP_SERVICE_TOKEN: string;
    VK_APP_ID: string;

    VK_BOT_WHITELIST: string;
    VK_BOT_BLACKLIST: string;
    VK_BOT_TOKEN: string;
    VK_BOT_SECRET: string;
    VK_BOT_CONFIRMATION_CODE: string;
    VK_BOT_GIFT_STICKER_PACK_ID: string;
  };
}
