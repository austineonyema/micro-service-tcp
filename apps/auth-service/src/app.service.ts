import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  ping() {
    return {
      service: 'auth-service',
      status: 'ok',
      transport: 'tcp',
      timestamp: new Date().toISOString(),
    };
  }

  validateToken(payload: { token: string }) {
    return {
      valid: payload.token.length > 0,
      userId: payload.token.length > 0 ? 'demo-user-id' : null,
    };
  }

  onUserRegistered(payload: { userId: string; email: string }) {
    this.logger.log(
      `User registered event receieved: ${payload.userId} (${payload.email})`,
    );
  }
}
