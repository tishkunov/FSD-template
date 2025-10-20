import { Transaction } from "../model/types";

export const TransactionItem = ({ transaction }: { transaction: Transaction }) => (
  <div>
    <span>{transaction.description}</span>
    <span>{transaction.amount}</span>
    <span>{transaction.date}</span>
  </div>
);
