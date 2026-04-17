import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

function resolvePort(rawPort: string | number | undefined, fallbackPort: number): number {
  if (typeof rawPort === 'number' && Number.isInteger(rawPort) && rawPort > 0) {
    return rawPort;
  }

  if (typeof rawPort === 'string') {
    const parsedPort = Number(rawPort);

    if (Number.isInteger(parsedPort) && parsedPort > 0) {
      return parsedPort;
    }
  }

  return fallbackPort;
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = resolvePort(configService.get<string | number>('SERVER_PORT'), 3000);

  app.setGlobalPrefix('api');

  await app.listen(port);
}

void bootstrap();
