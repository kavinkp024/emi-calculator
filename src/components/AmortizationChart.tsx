"use client";
import React, { useMemo, useEffect, useRef } from "react";
import {
  Chart as ChartJS,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  ChartConfiguration,
} from "chart.js";
import useTheme from "../hooks/useTheme";

ChartJS.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
);

interface PaymentData {
  month: number;
  principal: number;
  interest: number;
}

interface AmortizationChartProps {
  data: PaymentData[];
  isTenureInMonths: boolean;
  principal: number | null;
}

const AmortizationChart: React.FC<AmortizationChartProps> = React.memo(
  ({ data, isTenureInMonths, principal }) => {
    const sampledData = useMemo(() => {
      if (data.length <= 100) return data;
      const step = Math.ceil(data.length / 100);
      return data.filter((_, index) => index % step === 0);
    }, [data]);

    const chartRef = useRef<HTMLCanvasElement | null>(null);
    const chartInstanceRef = useRef<ChartJS | null>(null);
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    useEffect(() => {
      const ctx = chartRef.current?.getContext("2d");
      if (!ctx) return;

      chartInstanceRef.current?.destroy();

      const labels = sampledData.map((d) => d.month);
      const principalData = sampledData.map((d) => d.principal);
      const interestData = sampledData.map((d) => d.interest);

      const config: ChartConfiguration<"line"> = {
        type: "line",
        data: {
          labels,
          datasets: [
            {
              label: "Principal",
              data: principalData,
              borderColor: "#4CAF50",
              backgroundColor: "rgba(76, 175, 80, 0.2)",
              fill: true,

              pointRadius: 0,
              pointHoverRadius: 6,
              pointHitRadius: 10,
              tension: 0.3,
            },
            {
              label: "Interest",
              data: interestData,
              borderColor: "#F44336",
              backgroundColor: "rgba(244, 67, 54, 0.2)",
              fill: true,

              pointRadius: 0,
              pointHoverRadius: 6,
              pointHitRadius: 10,
              tension: 0.3,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,

          interaction: {
            mode: "nearest",
            intersect: false,
          },

          plugins: {
            legend: {
              display: true,
              labels: {
                color: isDark ? "#E5E7EB" : "#1F2937",
              },
            },

            tooltip: {
              enabled: true,
              callbacks: {
                label: (ctx) =>
                  `${ctx.dataset.label}: ₹${ctx.parsed.y.toLocaleString()}`,
              },
            },

            datalabels: {
              display: false,
            },
          },

          scales: {
            x: {
              title: {
                display: true,
                text: isTenureInMonths ? "Months" : "Months",
                color: isDark ? "#9CA3AF" : "#374151",
              },
              ticks: { color: isDark ? "#9CA3AF" : "#4B5563" },
              grid: { color: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)" },
            },
            y: {
              title: {
                display: true,
                text: principal ? "₹ Amount" : "Amount",
                color: isDark ? "#9CA3AF" : "#374151",
              },
              ticks: {
                color: isDark ? "#9CA3AF" : "#4B5563",
                callback: (value) => {
                  const num = value as number;
                  const lakhs = num / 100000;
                  return lakhs >= 1
                    ? `${lakhs.toFixed(1)}L`
                    : num.toLocaleString();
                },
              },
              grid: { color: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)" },
            },
          },
        },
      };

      chartInstanceRef.current = new ChartJS(ctx, config);

      return () => {
        chartInstanceRef.current?.destroy();
        chartInstanceRef.current = null;
      };
    }, [sampledData, isTenureInMonths, principal, isDark]);

    return (
      <div style={{ height: "400px" }}>
        <canvas ref={chartRef} />
      </div>
    );
  }
);

AmortizationChart.displayName = "AmortizationChart";
export default AmortizationChart;