import { Module } from '@nestjs/common';
import { AuthService } from '@/modules/auth/auth.service';
import { AuthController } from '@/modules/auth/auth.controller';

import { VkApiModule } from '@/modules/vk/vk.module';
import { UsersModule } from '@/modules/users/users.module';
import { GlobalJwtStrategy } from '@/auth/strategies/global-jwt.strategy';
import { AdminJwtStrategy } from '@/auth/strategies/admin-jwt.strategy';
import { IntegrationJwtStrategy } from '@/auth/strategies/integration-jwt.strategy';
import { TokensService } from '@/modules/tokens/tokens.service';
import { JwtProviderModule } from '@/auth/jwt/jwt.module';

@Module({
  imports: [JwtProviderModule, VkApiModule, UsersModule],
  providers: [
    AuthService,
    TokensService,
    AdminJwtStrategy,
    GlobalJwtStrategy,
    IntegrationJwtStrategy,
  ],
  controllers: [AuthController],
})
export class AuthModule {}
