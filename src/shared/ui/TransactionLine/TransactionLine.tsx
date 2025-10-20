import { Transaction } from "@/entities/transaction";
import { TransactionTypeIcon } from "@/entities/transaction/ui/TransactionTypeIcon/TransactionTypeIcon";
import styles from "./TransactionLine.module.css";
import { format } from "date-fns";
import { TransactionType } from "@/shared/constants/transaction-status";

type Props = {
  transaction: Transaction;
};

export const TransactionLine: React.FC<Props> = ({ transaction }) => {
  const formattedAmount = `${transaction.amount > 0 ? "+" : ""}`;
  const formattedDate = format(new Date(transaction.date), "dd.MM.yyyy");
  return (
    <li className={styles.transactionListItem} key={transaction.id}>
      <TransactionTypeIcon type={transaction.type} icon={transaction.icon} />
      <div className={styles.transactionName}>
        <div>{transaction.description}</div>
        <div>{transaction.from || transaction.to}</div>
      </div>
      <div
        className={`${styles.transactionAmount} ${
          transaction.type === TransactionType.INCOME
            ? styles.income
            : styles.expense
        }`}
      >
        {formattedAmount}
        {transaction.amount} ₽
      </div>
      <div className={styles.dateOperation}>{formattedDate}</div>
    </li>
  );
};
