import { useEffect, useState } from "react";
import { getBalanceHistory, type BalancePoint } from "@/entities/balance";
import { BalanceHistoryChart } from "@/entities/balance/ui/BalanceHistoryChart/BalanceHistoryChart";

export const ViewBalance: React.FC = () => {
  const [data, setData] = useState<BalancePoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBalanceHistory()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Загрузка...</div>;

  const labels = data.map((d) => d.label);
  const values = data.map((d) => d.value);

  return <BalanceHistoryChart labels={labels} values={values} />;
};
