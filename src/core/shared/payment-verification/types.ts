export type PaymentPollView =
  | { kind: "awaiting_payment"; emailLine: string }
  | { kind: "paid"; emailLine: string }
  | { kind: "error"; message: string }
  | { kind: "timeout" };
