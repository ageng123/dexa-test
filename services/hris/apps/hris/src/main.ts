import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("api")
  app.enableCors({
    method: "*",
    origin: "http://localhost:3080"
  })
  await app.listen(process.env.MAIN_PORT ?? 3000);
}
bootstrap();
