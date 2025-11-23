import { JwtService } from '@nestjs/jwt';
import { Inject, Injectable } from '@nestjs/common';

import { IntegrationTokenPayload, UserTokenPayload } from '@/auth/types';
import {
  JwtAdminServiceSymbol,
  JwtGlobalServiceSymbol,
  JwtIntegrationServiceSymbol,
} from '@/auth/constants';

@Injectable()
export class TokensService {
  constructor(
    @Inject(JwtAdminServiceSymbol)
    private readonly adminJwtService: JwtService,
    @Inject(JwtGlobalServiceSymbol)
    private readonly globalJwtService: JwtService,
    @Inject(JwtIntegrationServiceSymbol)
    private readonly integrationJwtService: JwtService,
  ) {}

  private _generateAdminAccessToken() {
    return this.adminJwtService.signAsync({});
  }

  private _generateIntegrationAccessToken(payload: IntegrationTokenPayload) {
    return this.integrationJwtService.signAsync(payload);
  }

  public generateUserAccessToken(payload: UserTokenPayload) {
    return this.globalJwtService.signAsync(payload);
  }

  public verifyUserAccessToken(token: string) {
    return this.globalJwtService.verifyAsync<UserTokenPayload>(token);
  }
}
