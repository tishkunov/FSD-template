import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/shared/types";
import { fetchTransactions } from "@entities/transaction/transactionSlice";
import { TransactionList } from "@/entities/transaction/ui/TransactionList/TransactionList";
import styles from "./TransactionsPanel.module.css";
import { useEffect } from "react";

export const TransactionsPanel: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    items: transactions,
    loading,
    error,
  } = useSelector((state: RootState) => state.transactions);

  useEffect(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  return (
    <div className={styles.transactionPanel}>
      {loading && <div>Загрузка...</div>}
      {error && <div className={styles.errorMessage}>{error}</div>}
      <TransactionList transactions={transactions} />
    </div>
  );
};
