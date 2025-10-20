import { useEffect, useState } from "react";
import styles from "./ExpenseStatistics.module.css";
import { PieDonut } from "@/shared/ui/data-display/chart";
import { getExpenseStatistics, type ExpenseSlice } from "@entities/expense";

export const ExpensesStatistics: React.FC = () => {
  const [data, setData] = useState<ExpenseSlice[]>([]);
  useEffect(() => {
    getExpenseStatistics().then(setData);
  }, []);
  return (
    <div className={styles.wrapper}>
      <PieDonut data={data} cutout="20%" gapWidth={4} />
    </div>
  );
};
export default ExpensesStatistics;
