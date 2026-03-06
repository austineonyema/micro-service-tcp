import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class AppService {
  // constructor(private readonly logger: Logger) {} // will be readded when there's a proper logger service

  private readonly logger = new Logger(AppService.name);

  ping() {
    return {
      service: 'billing-service',
      status: 'ok',
      transport: 'tcp',
      timestamp: new Date().toISOString(),
    };
  }

  createInvoice(payload: { userId: string; amount: number }) {
    return {
      invoiceId: `inv_${Date.now()}`,
      userId: payload.userId,
      amoount: payload.amount,
      status: 'created',
    };
  }

  onPaymentReceived(payload: { invoiceId: string; amount: number }) {
    this.logger.log(
      `Payment receieved event: ${payload.invoiceId}, amount=${payload.amount}`,
    );
  }
}
