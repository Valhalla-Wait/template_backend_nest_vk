import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import * as redisStore from 'cache-manager-redis-store';

import EnvConfig from '@/config/envConfig';

@Module({
  imports: [
    CacheModule.register({
      ttl: 300000,
      isGlobal: true,

      useFactory: () => ({
        store: redisStore,

        port: EnvConfig.redis.port,
        host: EnvConfig.redis.host,
        auth_pass: EnvConfig.redis.password,
      }),
    }),
  ],
  exports: [CacheModule],
})
export class RedisProvider {}
