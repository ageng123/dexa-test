import { NestFactory } from '@nestjs/core';
import { EmployeeServiceModule } from './employee_service.module';
import {ValidationPipe} from "@nestjs/common";
import {ResponseInterceptor} from "@app/shared/interceptors/response_interceptor";
import {WinstonModule} from "nest-winston"
import {appLogger} from "../../log_message/src/logging/logger";

async function bootstrap() {
  const app = await NestFactory.create(EmployeeServiceModule, {
      logger: WinstonModule.createLogger({
          instance: appLogger
      })
  });
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      })
  )
    app.enableCors({
        origin: ["http://localhost:3080", "http://localhost:3081"],
        methods: "*",
        allowedHeaders: [
            "Content-Type",
            "Authorization",
            "Cache-Control",
            "X-Requested-With",
            "Expires",
            "Pragma"
        ],
        credentials: true,


    })
    app.useGlobalInterceptors(new ResponseInterceptor())
  await app.listen(process.env.EMPLOYEE_PORT ?? 3000);
}
bootstrap();
