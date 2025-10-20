import { useMemo } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

export type PieSlice = {
  label: string;
  value: number;
  color: string;
  offset?: number;
};

type Props = {
  data: PieSlice[];
  cutout?: string | number; // внутреннее отверстие
  gapColor?: string; // цвет «разделителей»
  gapWidth?: number; // толщина «разделителей»
  height?: number;
};

export const PieDonut: React.FC<Props> = ({
  data,
  cutout = "55%",
  gapColor = "#ffffff",
  gapWidth = 10,
  height = 320,
}) => {
  const chartData: ChartData<"doughnut"> = useMemo(
    () => ({
      labels: data.map((d) => d.label),
      datasets: [
        {
          data: data.map((d) => d.value),
          backgroundColor: data.map((d) => d.color),
          borderColor: Array(data.length).fill(gapColor),
          borderWidth: gapWidth,
          offset: data.map((d) => d.offset ?? 0), // «вынесенные» сегменты
          hoverOffset: 30,
          spacing: 0,
        },
      ],
    }),
    [data, gapColor, gapWidth]
  );

  const total = data.reduce((s, d) => s + d.value, 0);

  const options: ChartOptions<"doughnut"> = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const v = ctx.parsed as number;
              const p = Math.round((v / total) * 100);
              return `${p}% — ${ctx.label}`;
            },
          },
        },
        datalabels: {
          color: "#fff",
          formatter: (_val, ctx) => {
            const v =
              (ctx.chart.data.datasets[0].data as number[])[ctx.dataIndex] || 0;
            const p = Math.round((v / total) * 100);
            return `${p}%\n${ctx.chart.data.labels?.[ctx.dataIndex]}`;
          },
          font: { weight: "500", size: 14 },
          align: "center",
          anchor: "center",
          clip: false,
        },
      },
    }),
    [cutout, total]
  );

  return (
    <div style={{ height }}>
      <Doughnut data={chartData} options={options} />
    </div>
  );
};

export default PieDonut;
