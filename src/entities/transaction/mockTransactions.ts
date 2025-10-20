import { TransactionType } from "@/shared/constants/transaction-status";
import { Transaction } from "./model/types";

export const mockTransactions: Transaction[] = [
  {
    id: 1,
    type: TransactionType.EXPENSE,
    from: "Starbucks",
    description: "Кофе",
    date: "2024-06-01",
    amount: -250,
    icon: "coffee",
  },
  {
    id: 2,
    type: TransactionType.INCOME,
    from: "ООО Рога и Копыта",
    description: "Зарплата",
    date: "2024-05-31",
    amount: 50000,
    icon: "salary",
  },
  {
    id: 3,
    type: TransactionType.EXPENSE,
    from: "Магнит",
    description: "Продукты",
    date: "2024-05-30",
    amount: -1200,
    icon: "shop",
  },
];
