"use client";
import React, { useEffect, useRef } from "react";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    DoughnutController,
    ChartConfiguration,
} from "chart.js";
import useTheme from "../hooks/useTheme";

ChartJS.register(DoughnutController, ArcElement, Tooltip, Legend);

interface LoanPieChartProps {
    principal: number | null;
    totalInterest: number | null;
}

export default function LoanChart({ principal, totalInterest }: LoanPieChartProps) {
    const chartRef = useRef<HTMLCanvasElement | null>(null);
    const chartInstanceRef = useRef<ChartJS | null>(null);
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    useEffect(() => {
        if (!chartRef.current) return;

        const ctx = chartRef.current.getContext("2d");
        if (!ctx) return;

        // Clean up previous chart
        if (chartInstanceRef.current) {
            chartInstanceRef.current.destroy();
        }

        const p = Math.round(principal || 0);
        const i = Math.round(totalInterest || 0);

        const chartData = {
            labels: ["Principal", "Interest"],
            datasets: [
                {
                    data: [p, i],
                    backgroundColor: ["#3B82F6", "#EC4899"],
                    borderWidth: 2,
                    borderColor: isDark ? "#111827" : "#FFFFFF",
                    hoverOffset: 10,
                },
            ],
        };

        const chartOptions: ChartConfiguration<"doughnut">["options"] = {
            cutout: 0,
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: "bottom",
                    labels: {
                        color: isDark ? "#E5E7EB" : "#1F2937",
                        font: { size: 14, weight: 600 },
                        generateLabels: (chart) => {
                            const data = chart.data;
                            if (data.labels && data.datasets) {
                                return data.labels.map((label, index) => {
                                    const value = index === 0 ? p : i;
                                    const formattedValue = `₹${value.toLocaleString("en-IN")}`;
                                    return {
                                        text: `${label}: ${formattedValue}`,
                                        fillStyle: data.datasets[0].backgroundColor[index] as string,
                                        strokeStyle: data.datasets[0].borderColor as string,
                                        lineWidth: data.datasets[0].borderWidth as number,
                                        hidden: false,
                                        index: index
                                    };
                                });
                            }
                            return [];
                        }
                    },
                },
                tooltip: {
                    callbacks: {
                        label: (context) => {
                            const label = context.label || "";
                            const value = context.raw as number;
                            return `${label}: ₹${value.toLocaleString("en-IN")}`;
                        },
                    },
                },
            },
        };

        chartInstanceRef.current = new ChartJS(ctx, {
            type: "doughnut",
            data: chartData,
            options: chartOptions,
        });

        return () => chartInstanceRef.current?.destroy();
    }, [principal, totalInterest, isDark]);

    return (
        <div className="relative flex justify-center items-center mx-auto w-full max-w-[90%] sm:max-w-[350px] aspect-squarer">
            <canvas ref={chartRef} className="w-full h-full" />
        </div>
    );
}

LoanChart.displayName = 'LoanChart';