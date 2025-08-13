import { NestFactory } from '@nestjs/core';
import { AbsenceServiceModule } from './absence_service.module';
import {ValidationPipe} from "@nestjs/common";
import {ResponseInterceptor} from "@app/shared/interceptors/response_interceptor";

async function bootstrap() {
  const app = await NestFactory.create(AbsenceServiceModule);
  app.setGlobalPrefix("api")
  app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      })
  )
    app.useGlobalInterceptors(new ResponseInterceptor())
  await app.listen(process.env.ABSENCE_PORT ?? 3000);
}
bootstrap();
