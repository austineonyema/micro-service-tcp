import { Controller } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, Payload, EventPattern } from '@nestjs/microservices';
import type {
  AssetUploadedEvent,
  GetAssetRequest,
  GetAssetResponse,
  RpcResult,
} from '@ms/contracts';
import { PATTERNS } from '@ms/contracts';
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern(PATTERNS.media.healthPing)
  handlePing() {
    return this.appService.ping();
  }

  @MessagePattern(PATTERNS.media.assetGet)
  handleGetAsset(
    @Payload() payload: GetAssetRequest,
  ): RpcResult<GetAssetResponse> {
    return this.appService.getAsset(payload);
  }

  @EventPattern(PATTERNS.media.assetuploaded)
  handlerAssetUploaded(@Payload() payload: AssetUploadedEvent) {
    this.appService.onAssetUploaded(payload);
  }
}
