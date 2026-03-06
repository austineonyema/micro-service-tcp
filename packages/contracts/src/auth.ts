export interface AuthHealthResponse {
  service: "auth-service";
  status: "ok";
  transport: "tcp";
  timestamp: string;
}

export interface ValidateTokenRequest {
  token: string;
}

export interface ValidateTokenResponse {
  valid: boolean;
  userId: string | null;
  scopes: string[];
}

export interface UserRegisteredEvent {
  userId: string;
  email: string;
  occurredAt: string;
}
