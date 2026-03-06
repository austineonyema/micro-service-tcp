export const PATTERNS = {
  auth: {
    healthPing: "auth.health.ping.v1",
    tokenValidate: "auth.token.validate.v1",
    userRegistered: "auth.user.registered.v1",
  },
  media: {
    healthPing: "media.health.ping.v1",
    assetGet: "media.asset.get.v1",
    assetUploaded: "media.asset.uploaded.v1",
  },
  billing: {
    healthPing: "billing.health.ping.v1",
    invoiceCreate: "billing.invoice.create.v1",
    paymentReceived: "billing.payment.received.v1",
  },
} as const;

type DeepValue<T> = T extends string
  ? T
  : { [K in keyof T]: DeepValue<T[K]> }[keyof T];
export type PatternKey = DeepValue<typeof PATTERNS>;
