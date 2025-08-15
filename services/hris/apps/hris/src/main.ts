import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {WinstonModule} from "nest-winston"
import {appLogger} from "../../log_message/src/logging/logger";
async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
      logger: WinstonModule.createLogger({
        instance: appLogger
      })
  });
  app.setGlobalPrefix("api")
  app.enableCors({
    method: "*",
    origin: ["http://localhost:3080", "http://localhost:3081"],
  })
  await app.listen(process.env.MAIN_PORT ?? 3000);
}
bootstrap();
