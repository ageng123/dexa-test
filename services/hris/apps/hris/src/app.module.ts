import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import {ConfigModule, ConfigService} from "@nestjs/config";
import {PassportModule} from "@nestjs/passport";
import {JwtModule} from "@nestjs/jwt";
import {AuthService} from "./auth/auth.service";
import {AuthRepository} from "./auth/auth.repository";
import {AuthController} from "./auth/auth.controller";
import DataTypeUtils from "./utils/dataTypeUtils";
import {ResponseInterceptor} from "@app/shared/interceptors/response_interceptor";
import {GlobalAuthStrategy} from "@app/auth/auth.strategy";
import {GlobalAuthJwtGuard} from "@app/auth/auth.guard";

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
  controllers: [AppController, AuthController],
  providers: [AppService, ResponseInterceptor, DataTypeUtils, PrismaService, AuthRepository, AuthService, GlobalAuthStrategy, GlobalAuthJwtGuard],
    exports: [
        AuthService, DataTypeUtils,ResponseInterceptor, GlobalAuthStrategy, JwtModule, GlobalAuthJwtGuard, PassportModule, PrismaService
    ]
})
export class AppModule {}
