import { Module } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';

import envConfig from '@/config/envConfig';
import { JwtGlobalServiceSymbol } from '@/auth/constants';

@Module({
  imports: [
    JwtModule.register({
      secretOrKeyProvider: () => envConfig.jwt.userSecret,
      signOptions: { expiresIn: envConfig.jwt.userExpireTime },
    }),
  ],
  providers: [{ provide: JwtGlobalServiceSymbol, useExisting: JwtService }],
  exports: [JwtGlobalServiceSymbol],
})
export class JwtGlobalModule {}
