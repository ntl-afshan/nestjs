import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:3002'],
    credentials: true,
  });

  const port = 4000; // or get from env
  await app.listen(port);
  console.log(`App running on http://localhost:${port}`);
}

bootstrap();
