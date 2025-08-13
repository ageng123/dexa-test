import { NestFactory } from '@nestjs/core';
import { HrServiceModule } from './hr_service.module';

async function bootstrap() {
  const app = await NestFactory.create(HrServiceModule);
  await app.listen(process.env.HR_PORT ?? 3000);
}
bootstrap();
