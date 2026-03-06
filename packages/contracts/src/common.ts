export type ErrorCode =
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "TIMEOUT"
  | "INTERNAL";

export interface ServiceError {
  code: ErrorCode;
  message: string;
  details?: unknown;
  retryable?: boolean;
}

export interface MessageMeta {
  correlationId?: string;
  causationId?: string;
  timestamp?: string;
}

export interface RpcSuccess<T> {
  ok: true;
  data: T;
  meta?: MessageMeta;
}

export interface RpcFailure {
  ok: false;
  error: ServiceError;
  meta?: MessageMeta;
}

export type RpcResult<T> = RpcSuccess<T> | RpcFailure;

export function ok<T>(data: T, meta?: MessageMeta): RpcSuccess<T> {
  return { ok: true, data, meta };
}

export function fail(error: ServiceError, meta?: MessageMeta): RpcFailure {
  return { ok: false, error, meta };
}
