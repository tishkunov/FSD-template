// entities/balance/ui/BalanceHistoryChart/BalanceHistoryChart.tsx
import styles from "./BalanceHistoryChart.module.css";
import { LineAreaChart } from "@/shared/ui/data-display/chart";

type Props = {
  labels: string[];
  values: number[];
};

export const BalanceHistoryChart: React.FC<Props> = ({ labels, values }) => (
  <div className={styles.wrapper}>
    <LineAreaChart
      labels={labels}
      values={values}
      min={0}
      max={800}
      step={200}
      height={280}
    />
  </div>
);
