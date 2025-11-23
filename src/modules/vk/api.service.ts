import { HttpService } from '@nestjs/axios';
import * as formUrlEncoded from 'form-urlencoded';
import { Injectable, Logger } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { firstValueFrom } from 'rxjs';
import {
  VkApiNftMarketRequestBody,
  VkApiSecureAuthTokenRequestBody,
  VkApiUsersGetRequestBody,
} from '@/modules/vk/in.dto';
import {
  VkApiSecureCheckTokenResponse,
  VkApiUsersGetResponse,
  VkApiResponse,
} from '@/modules/vk/out.dto';
import { AxiosResponse } from 'axios';
import { VkExceptions } from '@/exceptions/vk';
import EnvConfig from '@/config/envConfig';

@Injectable()
export class VkApiService {
  constructor(private readonly http: HttpService) {}

  private readonly logger = new Logger(VkApiService.name);

  public async getUserProfileInfo(
    fields: (keyof VkApiUsersGetResponse)[],
    userIds: number[] = [],
  ): Promise<VkApiUsersGetResponse[]> {
    const body = plainToInstance(VkApiUsersGetRequestBody, {
      fields,
      v: EnvConfig.vk.version,
      access_token: EnvConfig.vk.serviceToken,
    });

    if (userIds.length) {
      body.user_ids = userIds;
    }

    const res: AxiosResponse<VkApiResponse<VkApiUsersGetResponse[]>> = await firstValueFrom(
      this.http.post('users.get', formUrlEncoded(body)),
    );

    if (res.data.error) {
      VkExceptions.UnprocessableEntity(res.data.error.error_msg);
    }

    return res.data.response;
  }

  public async authByAccessTokenOrError(token: string): Promise<VkApiSecureCheckTokenResponse> {
    const body = plainToInstance(VkApiSecureAuthTokenRequestBody, {
      token,
      v: EnvConfig.vk.version,
      access_token: EnvConfig.vk.serviceToken,
    });
    const res: AxiosResponse<VkApiResponse<VkApiSecureCheckTokenResponse>> = await firstValueFrom(
      this.http.post('secure.checkToken', formUrlEncoded(body)),
    );

    if (res.data.error) {
      VkExceptions.UnprocessableEntity(res.data.error.error_msg);
    }

    if (!res.data.response.success) {
      VkExceptions.Unauthorized();
    }

    return res.data.response;
  }

  public async callAchievementNftRequest(vkId: number, achievementId: string) {
    const body = plainToInstance(VkApiNftMarketRequestBody, {
      v: 5.81,
      key: EnvConfig.vk.nftToken,
      access_token: EnvConfig.vk.serviceToken,
      data: JSON.stringify({
        user_id: vkId,
        token_id: achievementId,
      }),
    });

    const res: AxiosResponse<VkApiResponse<VkApiSecureCheckTokenResponse>> = await firstValueFrom(
      this.http.post('nftMarket.partnerMint', formUrlEncoded(body)),
    );

    if (res.data.error) {
      this.logger.error(res.data.error.error_msg);

      const params = res.data.error.request_params;
      if (params && params.length) {
        const lastParams = params[params.length - 1];
        this.logger.error(JSON.stringify(lastParams));
      }

      VkExceptions.UnprocessableEntity(res.data.error.error_msg);
    }

    return res.data.response;
  }
}
