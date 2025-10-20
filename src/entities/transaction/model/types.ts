import { TransactionType } from "@/shared/constants/transaction-status";

export interface Transaction {
  id: number;
  type: TransactionType;
  from?: string;
  to?: string;
  description: string;
  date: string;
  amount: number;
  icon?: string;
}
