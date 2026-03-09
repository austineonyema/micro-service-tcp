import { Logger, type Type } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { type MicroserviceOptions, Transport } from '@nestjs/microservices';
import { config as loadEnv } from 'dotenv';
import { join } from 'node:path';

export interface BootstrapTcpMicroserviceOptions {
  serviceName: string;
  module: Type<unknown>;
  defaultPort: number;
  defaultHost?: string;
  envPath?: string;
}

export function getTcpPort(defaultPort: number, env = process.env): number {
  const raw = env.TCP_PORT;
  if (!raw) return defaultPort;

  const port = Number(raw);
  if (!Number.isInteger(port) || port <= 0) {
    throw new Error(`Invalid TCP_PORT: "${raw}"`);
  }

  return port;
}

export async function bootstrapTcpMicroservice({
  serviceName,
  module,
  defaultPort,
  defaultHost = '127.0.0.1',
  envPath = join(process.cwd(), '.env'),
}: BootstrapTcpMicroserviceOptions): Promise<void> {
  loadEnv({ path: envPath });

  const host = process.env.TCP_HOST ?? defaultHost;
  const port = getTcpPort(defaultPort);
  const logger = new Logger('Bootstrap');

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(module, {
    transport: Transport.TCP,
    options: { host, port },
  });

  await app.listen();
  logger.log(`${serviceName} listening on tcp://${host}:${port}`);
}
