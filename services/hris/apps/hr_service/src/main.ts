import { NestFactory } from '@nestjs/core';
import { HrServiceModule } from './hr_service.module';
import {WinstonModule} from "nest-winston";
import {appLogger} from "../../log_message/src/logging/logger";

async function bootstrap() {
  const app = await NestFactory.create(HrServiceModule, {
      logger: WinstonModule.createLogger({
        instance: appLogger
      })
  });
  await app.listen(process.env.HR_PORT ?? 3000);
}
bootstrap();
