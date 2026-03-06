import { config as loadEnv } from 'dotenv';
import { join } from 'path';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

// Load service-local .env before reading process.env to avoid stories that touch
loadEnv({ path: join(process.cwd(), '.env') });

function getPort(defaultPort: number): number {
  const raw = process.env.TCP_PORT;
  if (!raw) return defaultPort;
  const port = Number(raw);
  if (!Number.isInteger(port) || port <= 0) {
    throw new Error(`Invalid TCP_PORT: "${raw}"`);
  }
  return port;
}

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const host = process.env.TCP_HOST ?? '127.0.0.1';
  const port = getPort(4002);

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: { host, port },
    },
  );

  await app.listen();
  logger.log(`billing-service listening on tcp://${host}:${port}`);
}
void bootstrap();
