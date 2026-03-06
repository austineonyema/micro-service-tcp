import { Controller } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, Payload, EventPattern } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern('billing.health.ping.v1')
  handlePing() {
    return this.appService.ping();
  }

  @MessagePattern('billing.invoice.create.v1')
  handleCreateInvoice(@Payload() payload: { userId: string; amount: number }) {
    return this.appService.createInvoice(payload);
  }

  @EventPattern('billing.payment.received.v1')
  handlerInvoiceReceived(
    @Payload() payload: { invoiceId: string; amount: number },
  ) {
    this.appService.onPaymentReceived(payload);
  }
}
