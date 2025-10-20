import { useEffect, useState } from "react";
import styles from "./BalanceHistory.module.css";
import { getBalanceHistory, type BalancePoint } from "@entities/balance";
import { LineAreaChart } from "@/shared/ui/data-display/chart";

export const BalanceHistory: React.FC = () => {
  const [data, setData] = useState<BalancePoint[]>([]);

  useEffect(() => {
    getBalanceHistory().then(setData);
  }, []);

  const labels = data.map((d) => d.label);
  const values = data.map((d) => d.value);

  return (
    <div className={styles.wrapper}>
      <LineAreaChart labels={labels} values={values} min={0} max={800} step={200} height={280} />
    </div>
  );
};

export default BalanceHistory;
