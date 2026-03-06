export interface MediaHealthResponse {
  service: "media-service";
  status: "ok";
  transport: "tcp";
  timestamp: string;
}

export interface GetAssetRequest {
  assetId: string;
}

export interface GetAssetResponse {
  assetId: string;
  ownerId: string;
  url: string;
  status: "available" | "processing" | "missing";
}

export interface AssetUploadedEvent {
  assetId: string;
  ownerId: string;
  occurredAt: string;
}
