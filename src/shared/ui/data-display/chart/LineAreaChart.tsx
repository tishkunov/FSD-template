import { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export type LineAreaChartProps = {
  labels: string[];
  values: number[];
  min?: number;
  max?: number;
  step?: number;
  height?: number;
};

export const LineAreaChart: React.FC<LineAreaChartProps> = ({
  labels,
  values,
  min = 0,
  max = 800,
  step = 200,
  height = 280,
}) => {
  const data = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: "Баланс",
          data: values,
          borderWidth: 4,
          borderColor: "#1d4ed8",
          pointRadius: 0,
          cubicInterpolationMode: "monotone" as const,
          tension: 0.35,
          fill: true,
          backgroundColor: (ctx: any) => {
            const chart = ctx.chart;
            const { ctx: g, chartArea } = chart;
            if (!chartArea) return "rgba(29,78,216,0.12)";
            const gradient = g.createLinearGradient(
              0,
              chartArea.top,
              0,
              chartArea.bottom
            );
            gradient.addColorStop(0, "rgba(29,78,216,0.18)");
            gradient.addColorStop(1, "rgba(29,78,216,0.02)");
            return gradient;
          },
        },
      ],
    }),
    [labels, values]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          mode: "index" as const,
          intersect: false,
          displayColors: false,
          padding: 12,
        },
      },
      scales: {
        x: {
          grid: { color: "#dbe3f7", borderDash: [6, 6], drawTicks: false },
          ticks: { color: "#718ebf" },
        },
        y: {
          min,
          max,
          ticks: { stepSize: step, color: "#718ebf" },
          grid: { color: "#dbe3f7", borderDash: [6, 6] },
        },
      },
      elements: {
        line: { borderJoinStyle: "round" as const, capBezierPoints: true },
      },
    }),
    [min, max, step]
  );

  return (
    <div style={{ height }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default LineAreaChart;
