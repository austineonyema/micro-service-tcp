export interface BillingHealthResponse {
  service: "billing-service";
  status: "ok";
  transport: "tcp";
  timestamp: string;
}

export interface CreateInvoiceRequest {
  userId: string;
  amount: number;
  currency: string;
}

export interface CreateInvoiceResponse {
  invoiceId: string;
  userId: string;
  amount: number;
  currency: string;
  status: "created";
}

export interface PaymentReceivedEvent {
  invoiceId: string;
  amount: number;
  currency: string;
  occurredAt: string;
}
