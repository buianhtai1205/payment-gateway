import {
  TransactionStatus,
  type Transaction,
} from "../../../shared/types/transaction";
import { transactions } from "../mocks/transactions.mock";

export interface CreateTransactionInput {
  cardNumber: string;
  amount: number;
  currency: string;
  merchantName: string;
}

const delay = async () =>
  new Promise((resolve) => {
    window.setTimeout(resolve, 250);
  });

const maskCardNumber = (cardNumber: string) =>
  `****${cardNumber.replace(/\s/g, "").slice(-4)}`;

const createStan = () =>
  String(Math.floor(100000 + Math.random() * 900000));

const shouldApprove = (cardNumber: string, amount: number) => {
  const normalizedCardNumber = cardNumber.replace(/\s/g, "");

  return normalizedCardNumber.endsWith("1111") || amount <= 500;
};

export const getTransactions = async () => {
  await delay();

  return [...transactions].sort(
    (first, second) =>
      new Date(second.createdAt).getTime() -
      new Date(first.createdAt).getTime(),
  );
};

export const createTransaction = async (
  input: CreateTransactionInput,
): Promise<Transaction> => {
  await delay();

  const approved = shouldApprove(input.cardNumber, input.amount);
  const transaction: Transaction = {
    id: crypto.randomUUID(),
    stan: createStan(),
    cardNumber: maskCardNumber(input.cardNumber),
    amount: input.amount,
    currency: input.currency,
    status: approved
      ? TransactionStatus.APPROVED
      : TransactionStatus.DECLINED,
    createdAt: new Date().toISOString(),
    merchantName: input.merchantName,
    responseCode: approved ? "00" : "51",
  };

  transactions.unshift(transaction);

  return transaction;
};
