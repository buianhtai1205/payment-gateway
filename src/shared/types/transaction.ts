export const TransactionStatus = {
  APPROVED: "APPROVED",
  DECLINED: "DECLINED",
  AUTHORIZED: "AUTHORIZED",
  CAPTURED: "CAPTURED",
} as const;

export type TransactionStatus =
  (typeof TransactionStatus)[keyof typeof TransactionStatus];

export interface Transaction {
  id: string;
  stan: string;
  cardNumber: string;
  amount: number;
  currency: string;
  status: TransactionStatus;
  createdAt: string;
  merchantName: string;
  responseCode: string;
}
