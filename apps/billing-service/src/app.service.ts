import {
  BillingHealthResponse,
  CreateInvoiceRequest,
  CreateInvoiceResponse,
  PaymentReceivedEvent,
  RpcResult,
  ok,
} from '@ms/contracts';
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class AppService {
  // constructor(private readonly logger: Logger) {} // will be readded when there's a proper logger service

  private readonly logger = new Logger(AppService.name);

  ping(): BillingHealthResponse {
    return {
      service: 'billing-service',
      status: 'ok',
      transport: 'tcp',
      timestamp: new Date().toISOString(),
    };
  }

  createInvoice(
    payload: CreateInvoiceRequest,
  ): RpcResult<CreateInvoiceResponse> {
    return ok({
      invoiceId: `inv_${Date.now()}`,
      userId: payload.userId,
      amount: payload.amount,
      status: 'created',
      currency: payload.currency ?? 'NGN',
    });
  }

  onPaymentReceived(payload: PaymentReceivedEvent) {
    this.logger.log(
      `Payment received event: ${payload.invoiceId}, amount=${payload.amount}`,
    );
  }
}
