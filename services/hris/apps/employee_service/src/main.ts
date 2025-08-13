import { NestFactory } from '@nestjs/core';
import { EmployeeServiceModule } from './employee_service.module';
import {ValidationPipe} from "@nestjs/common";
import {ResponseInterceptor} from "@app/shared/interceptors/response_interceptor";

async function bootstrap() {
  const app = await NestFactory.create(EmployeeServiceModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      })
  )
    app.enableCors({
        origin: ["http://localhost:3080"],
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
