import { Controller } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, Payload, EventPattern } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern('media.health.ping.v1')
  handlePing() {
    return this.appService.ping();
  }

  @MessagePattern('media.asset.get.v1')
  handleGetAsset(@Payload() payload: { assetId: string }) {
    return this.appService.getAsset(payload);
  }

  @EventPattern('media.asset.uploaded.v1')
  handlerAssetUploaded(
    @Payload() payload: { assetId: string; ownerId: string },
  ) {
    this.appService.onAssetUploaded(payload);
  }
}
