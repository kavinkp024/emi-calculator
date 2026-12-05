import { useState, useEffect } from 'react';
import useDebounce from '../utils/useDebounce';

interface EMIResults {
  emi: number | null;
  totalPayment: number | null;
  totalInterest: number | null;
  paymentSchedule: PaymentScheduleItem[];
}

interface PaymentScheduleItem {
  month: number;
  principal: number;
  interest: number;
  total: number;
  remainingPrincipal: number;
}

const generatePaymentSchedule = (
  emi: number,
  principal: number,
  monthlyRate: number,
  totalMonths: number
): PaymentScheduleItem[] => {
  const schedule: PaymentScheduleItem[] = [];
  let remainingBalance = principal;

  for (let month = 1; month <= totalMonths; month++) {
    const interestPayment = remainingBalance * monthlyRate;
    const principalPayment = emi - interestPayment;
    remainingBalance -= principalPayment;

    schedule.push({
      month,
      principal: Math.round(principalPayment),
      interest: Math.round(interestPayment),
      total: Math.round(emi),
      remainingPrincipal: Math.round(Math.max(0, remainingBalance))
    });
  }

  return schedule;
};

const calculateEMI = (
  principal: number,
  rate: number,
  tenure: number,
  isTenureInMonths: boolean
): EMIResults => {
  if (!principal || !rate || !tenure) {
    return {
      emi: null,
      totalPayment: null,
      totalInterest: null,
      paymentSchedule: []
    };
  }

  const totalMonths = isTenureInMonths ? tenure : tenure * 12;
  const monthlyRate = rate / 100 / 12;

  // Calculate EMI
  let emi: number;
  if (monthlyRate === 0) {
    emi = principal / totalMonths;
  } else {
    emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
          (Math.pow(1 + monthlyRate, totalMonths) - 1);
  }

  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - principal;

  // Generate payment schedule
  const paymentSchedule = generatePaymentSchedule(emi, principal, monthlyRate, totalMonths);

  return {
    emi: Number(emi.toFixed(2)),
    totalPayment: Number(totalPayment.toFixed(2)),
    totalInterest: Number(totalInterest.toFixed(2)),
    paymentSchedule
  };
};

const useEMICalculator = (
  principal: number,
  rate: number,
  tenure: number | null,
  isTenureInMonths: boolean
): EMIResults => {
  const [results, setResults] = useState<EMIResults>({
    emi: null,
    totalPayment: null,
    totalInterest: null,
    paymentSchedule: []
  });

  // Debounce inputs to avoid excessive calculations
  const debouncedPrincipal = useDebounce(principal, 300);
  const debouncedRate = useDebounce(rate, 300);
  const debouncedTenure = useDebounce(tenure, 300);

  useEffect(() => {
    if (debouncedPrincipal > 0 && debouncedRate > 0 && debouncedTenure && debouncedTenure > 0) {
      const calculationResults = calculateEMI(
        debouncedPrincipal,
        debouncedRate,
        debouncedTenure,
        isTenureInMonths
      );
      setResults(calculationResults);
    } else {
      setResults({
        emi: null,
        totalPayment: null,
        totalInterest: null,
        paymentSchedule: []
      });
    }
  }, [debouncedPrincipal, debouncedRate, debouncedTenure, isTenureInMonths]);

  return results;
};

export default useEMICalculator;
export type { EMIResults, PaymentScheduleItem };