import { NestFactory } from '@nestjs/core';
import { FileServiceModule } from './file_service.module';
import {ResponseInterceptor} from "@app/shared/interceptors/response_interceptor";

async function bootstrap() {
  const app = await NestFactory.create(FileServiceModule);
  app.useGlobalInterceptors(new ResponseInterceptor())
  app.setGlobalPrefix("api")
  await app.listen(process.env.FILE_PORT ?? 3000);
}
bootstrap();
