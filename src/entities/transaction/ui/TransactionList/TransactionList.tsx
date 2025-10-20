import { Transaction } from "../../model/types";
import { TransactionTypeIcon } from "../TransactionTypeIcon/TransactionTypeIcon";
import { format } from "date-fns";
import styles from "./TransactionList.module.css";
import { TransactionLine } from "@/shared/ui/TransactionLine/TransactionLine";

type Props = {
  transactions: Transaction[];
};

export const TransactionList: React.FC<Props> = ({ transactions }) => (
  <ul className={styles.transactionList}>
    {transactions.map((tx) => (
      <TransactionLine key={tx.id} transaction={tx} />
    ))}
  </ul>
);
