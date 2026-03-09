import { bootstrapTcpMicroservice } from '@ms/shared';
import { AppModule } from './app.module';

void bootstrapTcpMicroservice({
  serviceName: 'auth-service',
  module: AppModule,
  defaultPort: 4001,
});
