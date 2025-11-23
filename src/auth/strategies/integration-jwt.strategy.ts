import { ExtractJwt, Strategy } from 'passport-jwt';
import { ForbiddenException, Injectable } from '@nestjs/common';
import { AbstractStrategy, PassportStrategy } from '@nestjs/passport';

import EnvConfig from '@/config/envConfig';
import { IntegrationTokenPayload } from '@/auth/types';
import { JwtAccessType, possibleIntegrationServices } from '@/auth/constants';

@Injectable()
export class IntegrationJwtStrategy
  extends PassportStrategy(Strategy, JwtAccessType.INTEGRATION)
  implements AbstractStrategy
{
  constructor() {
    super({
      secretOrKey: EnvConfig.jwt.integrationSecret,
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    });
  }

  public async validate(payload: IntegrationTokenPayload) {
    try {
      if (!possibleIntegrationServices.includes(payload.service)) {
        throw new Error('Незарегистрированный сервис интеграции');
      }

      return payload;
    } catch (error) {
      throw new ForbiddenException((error as Error).message);
    }
  }
}
