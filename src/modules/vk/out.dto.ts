import { AutoMap } from '@automapper/classes';

export class VkApiSecureCheckTokenResponse {
  public readonly user_id: number;
  public readonly success: boolean;
}

export class VkApiUsersGetResponse {
  public readonly id: number;
  public readonly first_name: string;
  public readonly last_name: string;
}

export class VkApiErrorRequestParams {
  public readonly key: string;
  public readonly value: string;
}

export class VkApiError {
  public readonly error_code: number;
  public readonly error_msg: string;
  @AutoMap(() => [VkApiErrorRequestParams])
  public readonly request_params: VkApiErrorRequestParams[];
}

export type VkApiResponse<T> =
  | { response: T; error: undefined }
  | { error: VkApiError; response: undefined };
