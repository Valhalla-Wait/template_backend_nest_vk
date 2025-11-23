import { GUARD_SERVICE, IntegrationServiceType, IS_INTEGRATION_KEY } from '@/auth/constants';
import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';

import { IntegrationJwtGuard } from '@/auth/guards/integration-jwt.guard';

export function Integration(service: IntegrationServiceType) {
  return applyDecorators(
    SetMetadata(IS_INTEGRATION_KEY, true),
    SetMetadata(GUARD_SERVICE, service),
    UseGuards(IntegrationJwtGuard),
  );
}
