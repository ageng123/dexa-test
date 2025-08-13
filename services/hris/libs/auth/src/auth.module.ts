import { Module } from '@nestjs/common';
import {GlobalAuthService} from './auth.service';
import {GlobalAuthJwtGuard} from "@app/auth/auth.guard";
import {ConfigModule, ConfigService} from "@nestjs/config";
import {PassportModule} from "@nestjs/passport";
import {JwtModule} from "@nestjs/jwt";
import {GlobalAuthStrategy} from "@app/auth/auth.strategy";

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal: true}),
    PassportModule.register({defaultStrategy: "jwt"}),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: process.env.SECRET_KEY,
        signOptions: { algorithm: 'HS256', expiresIn: '1h' },
      })
    })
  ],
  providers: [GlobalAuthService, GlobalAuthJwtGuard, GlobalAuthStrategy],
  exports: [GlobalAuthService, GlobalAuthJwtGuard, JwtModule, GlobalAuthStrategy],
})
export class AuthModule {}
