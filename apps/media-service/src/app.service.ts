import {
  AssetUploadedEvent,
  GetAssetRequest,
  GetAssetResponse,
  MediaHealthResponse,
  ok,
  RpcResult,
} from '@ms/contracts';
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class AppService {
  // constructor(private readonly logger: Logger) {}
  private readonly logger = new Logger(AppService.name);

  ping(): MediaHealthResponse {
    return {
      service: 'media-service',
      status: 'ok',
      transport: 'tcp',
      timestamp: new Date().toISOString(),
    };
  }

  getAsset(payload: GetAssetRequest): RpcResult<GetAssetResponse> {
    return ok({
      ownerId: 'user-defaultId', //used ;for now, will implment id from auth
      assetId: payload.assetId,
      url: `https://cdn.example.com/assets/${payload.assetId}`,
      status: 'available',
    });
  }

  onAssetUploaded(payload: AssetUploadedEvent) {
    this.logger.log(
      `Asset uploaded event receieved:${payload.assetId} by (${payload.ownerId})`,
    );
  }
}
