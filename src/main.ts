import { existsSync } from 'fs';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// Local development: load .env if there is one (Node 20.12+). In production, set real environment variables.
if (existsSync('.env')) {
  (process as NodeJS.Process & { loadEnvFile(): void }).loadEnvFile();
}

const port = process.env.PORT || 3000

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  await app.listen(port);
}
bootstrap();
