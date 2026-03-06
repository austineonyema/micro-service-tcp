import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const host = process.env.TCP_HOST ?? '127.0.0.1';
  const port = Number(process.env.TCP_PORT ?? 4002);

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
