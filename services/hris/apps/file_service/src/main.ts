import { NestFactory } from '@nestjs/core';
import { FileServiceModule } from './file_service.module';
import {ResponseInterceptor} from "@app/shared/interceptors/response_interceptor";
import {WinstonModule} from "nest-winston"
import {appLogger} from "../../log_message/src/logging/logger";

async function bootstrap() {
  const app = await NestFactory.create(FileServiceModule, {
    logger: WinstonModule.createLogger({
      instance: appLogger
    })
  });
  app.useGlobalInterceptors(new ResponseInterceptor())
  app.setGlobalPrefix("api")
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
  await app.listen(process.env.FILE_PORT ?? 3000);
}
bootstrap();
