import { Transaction } from "../model/types";

export function calcTotal(transactions: Transaction[]) {
  return transactions.reduce((sum, t) => sum + t.amount, 0);
}
