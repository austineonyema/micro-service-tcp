import { bootstrapTcpMicroservice } from '@ms/shared';
import { AppModule } from './app.module';

void bootstrapTcpMicroservice({
  serviceName: 'billing-service',
  module: AppModule,
  defaultPort: 4002,
});
