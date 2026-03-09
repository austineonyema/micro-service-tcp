import { bootstrapTcpMicroservice } from '@ms/shared';
import { AppModule } from './app.module';

void bootstrapTcpMicroservice({
  serviceName: 'media-service',
  module: AppModule,
  defaultPort: 4003,
});
