import { Controller } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, Payload, EventPattern } from '@nestjs/microservices';
import type {
  CreateInvoiceRequest,
  CreateInvoiceResponse,
  PaymentReceivedEvent,
  RpcResult,
} from '@ms/contracts';
import { PATTERNS } from '@ms/contracts';
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern(PATTERNS.billing.healthPing)
  handlePing() {
    return this.appService.ping();
  }

  @MessagePattern(PATTERNS.billing.invoiceCreate)
  handleCreateInvoice(
    @Payload() payload: CreateInvoiceRequest,
  ): RpcResult<CreateInvoiceResponse> {
    return this.appService.createInvoice(payload);
  }

  @EventPattern(PATTERNS.billing.paymentReceived)
  handlerInvoiceReceived(@Payload() payload: PaymentReceivedEvent) {
    this.appService.onPaymentReceived(payload);
  }
}
