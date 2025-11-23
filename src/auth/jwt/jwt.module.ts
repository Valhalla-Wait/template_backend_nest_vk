import { JwtAdminModule } from '@/auth/jwt/jwt-admin.module';
import { JwtGlobalModule } from '@/auth/jwt/jwt-global.module';
import { JwtIntegrationModule } from '@/auth/jwt/jwt-integration.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [JwtAdminModule, JwtIntegrationModule, JwtGlobalModule],
  exports: [JwtAdminModule, JwtIntegrationModule, JwtGlobalModule],
})
export class JwtProviderModule {}
