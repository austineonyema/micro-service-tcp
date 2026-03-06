import { Controller } from '@nestjs/common';
import { AppService } from './app.service';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { PATTERNS } from '@ms/contracts';
import type {
  ValidateTokenRequest,
  ValidateTokenResponse,
  RpcResult,
  UserRegisteredEvent,
} from '@ms/contracts';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern(PATTERNS.auth.healthPing)
  handlePing() {
    return this.appService.ping();
  }

  @MessagePattern(PATTERNS.auth.tokenValidate)
  handleValidateToken(
    @Payload() payload: ValidateTokenRequest,
  ): RpcResult<ValidateTokenResponse> {
    return this.appService.validateToken(payload);
  }

  @EventPattern(PATTERNS.auth.userRegistered)
  handleUserRegistered(@Payload() payload: UserRegisteredEvent) {
    this.appService.onUserRegistered(payload);
  }
}
