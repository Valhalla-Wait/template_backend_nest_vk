import { Optional } from 'src/common/types';

export class VkApiBaseRequestBody {
  public readonly v: string;
}

export class VkApiNftMarketRequestBody extends VkApiBaseRequestBody {
  public readonly key: string;
  public readonly access_token: string;
  public readonly data: string;
}

export class VkApiSecureAuthTokenRequestBody extends VkApiBaseRequestBody {
  public readonly token: string;
  public readonly access_token: string;
  public readonly ip: string;
}

export class VkApiUsersGetRequestBody extends VkApiBaseRequestBody {
  public readonly access_token: string;

  public user_ids: Optional<number[]>;
}
