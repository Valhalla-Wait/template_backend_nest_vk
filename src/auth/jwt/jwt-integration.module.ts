import { Module } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';

import envConfig from '@/config/envConfig';
import { JwtIntegrationServiceSymbol } from '@/auth/constants';

@Module({
  imports: [
    JwtModule.register({
      secretOrKeyProvider: () => envConfig.jwt.integrationSecret,
      signOptions: { expiresIn: envConfig.jwt.integrationExpireTime },
    }),
  ],
  providers: [{ provide: JwtIntegrationServiceSymbol, useExisting: JwtService }],
  exports: [JwtIntegrationServiceSymbol],
})
export class JwtIntegrationModule {}
