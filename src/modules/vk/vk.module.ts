import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { VkApiService } from '@/modules/vk/api.service';

import EnvConfig from '@/config/envConfig';

@Module({
  imports: [
    HttpModule.registerAsync({
      useFactory: () => {
        return { baseURL: EnvConfig.vk.baseUrl };
      },
    }),
  ],
  providers: [VkApiService],
  exports: [VkApiService],
})
export class VkApiModule {}
