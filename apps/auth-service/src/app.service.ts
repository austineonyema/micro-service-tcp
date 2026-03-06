import { Injectable, Logger } from '@nestjs/common';
import {
  AuthHealthResponse,
  ok,
  RpcResult,
  UserRegisteredEvent,
  ValidateTokenRequest,
  ValidateTokenResponse,
} from '@ms/contracts';

@Injectable()
export class AppService {
  // constructor(private readonly logger: Logger) {} // will be added when there's proper logger with provider
  private readonly logger = new Logger(AppService.name);

  ping(): AuthHealthResponse {
    return {
      service: 'auth-service',
      status: 'ok',
      transport: 'tcp',
      timestamp: new Date().toISOString(),
    };
  }

  validateToken(
    payload: ValidateTokenRequest,
  ): RpcResult<ValidateTokenResponse> {
    return ok({
      valid: payload.token.length > 0,
      userId: payload.token.length > 0 ? 'demo-user-id' : null,
      scopes: ['user:read'],
    });
  }

  onUserRegistered(payload: UserRegisteredEvent) {
    this.logger.log(
      `User registered event receieved: ${payload.userId} (${payload.email})`,
    );
  }
}
