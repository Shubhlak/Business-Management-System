import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  app.enableCors({
    origin: 'http://localhost:5173',  // Allow your React app
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });
  
  const port = configService.get<number>('PORT') || 3000;
  await app.listen(port);

  
  
  console.log(`App running on http://localhost:${port}`);
  console.log('DB Password from env:', configService.get('DB_PASSWORD')); // Debug line
}
bootstrap();