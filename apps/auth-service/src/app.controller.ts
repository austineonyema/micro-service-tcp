import { Controller } from '@nestjs/common';
import { AppService } from './app.service';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import {
  PATTERNS,
  ValidateTokenRequest,
  ValidateTokenResponse,
  RpcResult,
  ok,
} from '@ms/contracts';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern('auth.health.ping.v1')
  handlePing() {
    return this.appService.ping();
  }

  @MessagePattern('auth.token.validate.v1')
  handleValidateToken<ValidateTokenRequest>(
    @Payload() payload: { token: string },
  ) {
    return this.appService.validateToken(payload);
  }

  @EventPattern('auth.user.registered.v1')
  handlerUserRegistered(@Payload() payload: { userId: string; email: string }) {
    this.appService.onUserRegistered(payload);
  }
}
