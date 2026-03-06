import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class AppService {
  // constructor(private readonly logger: Logger) {}
  private readonly logger = new Logger(AppService.name);

  ping() {
    return {
      service: 'media-service',
      status: 'ok',
      transport: 'tcp',
      timestamp: new Date().toISOString(),
    };
  }

  getAsset(payload: { assetId: string }) {
    return {
      assetId: payload.assetId,
      url: `https://cdn.example.com/assets/${payload.assetId}`,
      status: 'available',
    };
  }

  onAssetUploaded(payload: { assetId: string; ownerId: string }) {
    this.logger.log(
      `Asset uploaded event receieved:${payload.assetId} by (${payload.ownerId})`,
    );
  }
}
