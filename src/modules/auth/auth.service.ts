import { Injectable } from '@nestjs/common';

import { VkApiService } from '@/modules/vk/api.service';
import { UsersService } from '@/modules/users/users.service';
import { TokensService } from '@/modules/tokens/tokens.service';

import { AuthDto } from '@/modules/auth/dto/auth.in.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly vkApiService: VkApiService,
    private readonly tokensService: TokensService,
  ) {}

  async auth(data: AuthDto) {
    const response = await this.vkApiService.authByAccessTokenOrError(data.token);

    let user = await this.usersService.findByIdOrError(response.user_id, true);

    if (!user) {
      user = await this.usersService.createByVkId(response.user_id);
    }

    const accessToken = await this.tokensService.generateUserAccessToken({ vkId: user.vkId });

    return { accessToken, user };
  }
}
