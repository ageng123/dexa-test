import { NestFactory } from '@nestjs/core';
import { LogMessageModule } from './log_message.module';

async function bootstrap() {
  const app = await NestFactory.create(LogMessageModule);
  await app.listen(process.env.LOG_PORT ?? 3000);
}
bootstrap();
