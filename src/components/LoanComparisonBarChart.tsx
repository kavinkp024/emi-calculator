"use client";
import React, { useState, useRef } from 'react';
import { Bar } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartEvent,
  ActiveElement
} from 'chart.js';
import { Loan } from '../types/loanTypes';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels
);

interface LoanComparisonBarChartProps {
  loans: Loan[];
}

const colors = ['#007bff', '#28a745', '#ffc107', '#dc3545'];

const LoanComparisonBarChart: React.FC<LoanComparisonBarChartProps> = ({ loans = [] }) => {
  const [selectedLoanIndex, setSelectedLoanIndex] = useState<number | null>(null);
  const [visibleLoans, setVisibleLoans] = useState<boolean[]>(loans.map(() => true));
  const chartRef = useRef(null);
  const categories = ['EMI', 'Total Interest', 'Total Cost'];

  const toggleLoanVisibility = (index: number) => {
    setVisibleLoans(prev => {
      const newVisibility = [...prev];
      newVisibility[index] = !newVisibility[index];
      if (selectedLoanIndex === index && !newVisibility[index]) {
        setSelectedLoanIndex(null);
      }
      return newVisibility;
    });
  };

  const datasets = loans
    .map((loan, idx) => ({
      label: loan.bankName || `Loan ${loan.id}`,
      data: [
        loan.emi ?? 0,
        loan.totalInterest ?? 0,
        loan.totalPayment ?? 0,
      ],
      backgroundColor:
        visibleLoans[idx]
          ? selectedLoanIndex === idx
            ? colors[idx % colors.length]
            : colors[idx % colors.length]
          : 'transparent',
      borderRadius: 4,
      maxBarThickness: 40,
      borderColor: selectedLoanIndex === idx ? 'black' : undefined,
      borderWidth: selectedLoanIndex === idx ? 2 : 0,
    }))
    .filter((_, idx) => visibleLoans[idx]);

  const data = {
    labels: categories,
    datasets,
  };

  const options = {
    responsive: true,
    onClick: (event: ChartEvent, elements: ActiveElement[]) => {
      if (elements.length > 0) {
        const clickedDatasetIndex = elements[0].datasetIndex;
        const visibleIndexes = visibleLoans
          .map((visible, i) => (visible ? i : -1))
          .filter(i => i !== -1);
        const actualLoanIndex = visibleIndexes[clickedDatasetIndex];

        setSelectedLoanIndex(prev =>
          prev === actualLoanIndex ? null : actualLoanIndex
        );
      }
    },
    plugins: {
      legend: { position: 'top' as const },
      datalabels: {
        anchor: 'end' as const,
        align: 'top' as const,
        color: '#000',
        font: { weight: 'bold' as const },
        formatter: (value: number) => `₹${value.toLocaleString()}`,
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.dataset.label || '';
            const value = context.parsed.y ?? 0;
            return `${label}: ₹${value.toLocaleString()}`;
          },
        },
      },
      title: {
        display: true,
        text: 'Loan Comparison Chart',
        font: { size: 20, weight: 'bold' as const },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: number) => `₹${value / 100000}L`,
        },
      },
      x: { stacked: false },
    },
  };

  const exportChart = () => {
    if (typeof window === 'undefined' || !chartRef.current) return;

    const base64Image = chartRef.current.toBase64Image();
    const link = document.createElement('a');
    link.href = base64Image;
    link.download = 'loan-comparison-chart.png';
    link.click();
  };

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        {loans.map((loan, idx) => (
          <label key={loan.id} className="text-teal-700 cursor-pointer">
            <input
              type="checkbox"
              checked={visibleLoans[idx]}
              onChange={() => toggleLoanVisibility(idx)}
              className="text-black cursor-pointer ml-5"
            />
            {loan.bankName || `Loan ${loan.id}`}
          </label>
        ))}
      </div>

      <div className="w-full">
        <div
          className="
          overflow-x-auto sm:overflow-x-visible   
        "
        >
          <div
            className="
            relative
            w-[120%] sm:w-full     
            h-[300px] sm:h-[400px]
            min-w-[600px] sm:min-w-0
          "
          >
            <Bar
              ref={chartRef}
              data={data}
              options={{
                ...options,
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  ...options.plugins,
                  datalabels: {
                    color: '#000',
                    font: () => ({
                      size: window.innerWidth < 640 ? 8 : 12,
                      weight: 'bold',
                    }),
                    anchor: () =>
                      window.innerWidth < 640 ? 'end' : 'end',
                    align: () =>
                      window.innerWidth < 640 ? 'start' : 'end',
                    clamp: true,
                    formatter: (value) => {
                      if (value >= 10000000) return (value / 10000000).toFixed(1) + 'Cr';
                      if (value >= 100000) return (value / 100000).toFixed(1) + 'L';
                      if (value >= 1000) return (value / 1000).toFixed(0) + 'K';
                      return value;
                    },
                  },
                },
                scales: {
                  ...options.scales,
                  x: {
                    ticks: {
                      color: '#333',
                      font: {
                        size: window.innerWidth < 640 ? 8 : 12,
                      },
                    },
                  },
                  y: {
                    ticks: {
                      color: '#333',
                      font: {
                        size: window.innerWidth < 640 ? 8 : 12,
                      },
                    },
                  },
                },
              }}
              plugins={[ChartDataLabels]}
            />
          </div>
        </div>
      </div>
      <div className="flex justify-center w-full mt-5 px-4">
        <button
          onClick={exportChart}
          className="w-full max-w-[200px] sm:w-auto sm:min-w-[150px] py-2 px-6 bg-sky-600 hover:bg-sky-400 text-white font-semibold rounded-md shadow-lg transition-all duration-300 cursor-pointer"
        >
          Download Chart
        </button>
      </div>
    </div>
  );
};

export default LoanComparisonBarChart;