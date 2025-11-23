import { AuthGuard } from '@nestjs/passport';
import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

import { Reflector } from '@nestjs/core';
import { GUARD_SERVICE, JwtAccessType } from '@/auth/constants';

import { IntegrationTokenPayload } from '@/auth/types';

@Injectable()
export class IntegrationJwtGuard
  extends AuthGuard(JwtAccessType.INTEGRATION)
  implements CanActivate
{
  constructor(private readonly reflector: Reflector) {
    super();
  }

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const isValidated = await super.canActivate(context);
    if (!isValidated) return false;

    // NOTE
    // Результат валидации стратегии IntegrationJwtStrategy кладется в user
    const { service }: IntegrationTokenPayload = context.switchToHttp().getRequest().user;
    const guardService = this.reflector.getAllAndOverride(GUARD_SERVICE, [context.getHandler()]);

    if (service !== guardService) {
      throw new ForbiddenException('Некорректный скоуп использования токена');
    }

    return true;
  }
}
