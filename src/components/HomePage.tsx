"use client";
import React, { useState, useEffect, useMemo, useRef } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { formatCurrency } from '../types/formatCurrency';
import CurrencyInput from '../utils/currencyInput';
import RateInput from '../utils/rateInput';
import { Inter } from 'next/font/google';
import TenureInput from '../utils/tenure';
import useEMICalculator from '../hooks/useEMICalculator';
import FormField from './FormField';
import StatCard from './StatCard';
import AmortizationTable from './AmortizationTable';

const FaRegFilePdf = dynamic(
  () => import('react-icons/fa6').then((mod) => mod.FaRegFilePdf),
  { ssr: false, loading: () => <span aria-hidden="true">📄</span> }
);
const FaRegFileExcel = dynamic(
  () => import('react-icons/fa6').then((mod) => mod.FaRegFileExcel),
  { ssr: false, loading: () => <span aria-hidden="true">📊</span> }
);

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true
});

const chartSkeleton = (
  <div className="h-[320px] sm:h-[380px] w-full bg-gray-100 dark:bg-white/5 rounded-lg animate-pulse flex items-center justify-center" aria-hidden="true">
    <div className="w-40 h-40 rounded-full border-8 border-gray-200 dark:border-white/10" />
  </div>
);

const amortizationSkeleton = (
  <div className="h-64 sm:h-[400px] w-full bg-gray-100 dark:bg-white/5 rounded-lg animate-pulse" aria-hidden="true" />
);

const LoanChart = dynamic(() => import('./LoanChart'), {
  ssr: false,
  loading: () => chartSkeleton,
});
const AmortizationChart = dynamic(() => import('./AmortizationChart'), {
  ssr: false,
  loading: () => amortizationSkeleton,
});

type LoanType = 'home' | 'personal' | 'car';

const LOAN_TYPE_LABELS: Record<LoanType, string> = {
  home: 'Home Loan',
  personal: 'Personal Loan',
  car: 'Car Loan',
};

interface FieldTouched {
  principal: boolean;
  rate: boolean;
  tenure: boolean;
}

const HomePage = () => {
  const [activeLoanType, setActiveLoanType] = useState<LoanType>('home');
  const [principal, setPrincipal] = useState(0);
  const [rate, setRate] = useState(0);
  const [tenure, setTenure] = useState<number | null>(null);
  const [isTenureInMonths, setIsTenureInMonths] = useState(true);
  const [touched, setTouched] = useState<FieldTouched>({ principal: false, rate: false, tenure: false });

  const { emi, totalPayment, totalInterest, paymentSchedule } = useEMICalculator(
    principal,
    rate,
    tenure,
    isTenureInMonths
  );

  const [showAllMonths, setShowAllMonths] = useState(false);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const loanDefaults = useMemo(() => ({
    home: { principal: 5000000, rate: 8.5, tenure: 15, isTenureInMonths: false },
    personal: { principal: 100000, rate: 8, tenure: 3, isTenureInMonths: false },
    car: { principal: 100000, rate: 7, tenure: 3, isTenureInMonths: false },
  }), []);

  const loanTypes: LoanType[] = ['home', 'personal', 'car'];

  const handleLoanTypeClick = (type: LoanType) => {
    setActiveLoanType(type);
    const defaults = loanDefaults[type];
    setPrincipal(defaults.principal);
    setRate(defaults.rate);
    setTenure(defaults.tenure);
    setIsTenureInMonths(defaults.isTenureInMonths);
    setTouched({ principal: false, rate: false, tenure: false });
  };

  useEffect(() => {
    const defaults = loanDefaults[activeLoanType];
    setPrincipal(defaults.principal);
    setRate(defaults.rate);
    setTenure(defaults.tenure);
    setIsTenureInMonths(defaults.isTenureInMonths);
    // Runs once on mount to seed sensible defaults; activeLoanType only
    // changes afterwards via handleLoanTypeClick, which sets state directly.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTenureChange = (val: number | null) => {
    if (val === null) {
      setTenure(null);
      return;
    }
    const min = 0;
    const max = isTenureInMonths ? 360 : 30;
    setTenure(Math.max(min, Math.min(max, val)));
  };

  const handleUnitToggle = (months: boolean) => {
    if (months !== isTenureInMonths) {
      setTenure((prevTenure) => {
        if (prevTenure == null) return null;
        let newTenureValue = prevTenure;
        if (months) {
          newTenureValue = prevTenure * 12;
          if (newTenureValue > 360) newTenureValue = 360;
        } else {
          newTenureValue = Math.round(prevTenure / 12);
          if (newTenureValue < 1) newTenureValue = 1;
          if (newTenureValue > 30) newTenureValue = 30;
        }
        return newTenureValue;
      });
      setIsTenureInMonths(months);
    }
  };

  const errors = useMemo(() => {
    const fieldErrors: Partial<Record<keyof FieldTouched, string>> = {};
    if (!principal || principal <= 0) {
      fieldErrors.principal = 'Enter a loan amount greater than ₹0';
    } else if (principal > 100000000) {
      fieldErrors.principal = 'That amount looks unusually high — please double-check';
    }
    if (!rate || rate <= 0) {
      fieldErrors.rate = 'Enter a valid interest rate';
    } else if (rate > 50) {
      fieldErrors.rate = 'That rate looks unusually high — please double-check';
    }
    if (tenure === null || tenure <= 0) {
      fieldErrors.tenure = `Enter a valid tenure in ${isTenureInMonths ? 'months' : 'years'}`;
    }
    return fieldErrors;
  }, [principal, rate, tenure, isTenureInMonths]);

  const handleCalculate = () => {
    setTouched({ principal: true, rate: true, tenure: true });
    const firstErrorId = errors.principal
      ? 'field-loan-amount'
      : errors.rate
        ? 'field-interest-rate'
        : errors.tenure
          ? 'field-loan-tenure'
          : null;

    if (firstErrorId) {
      const el = document.getElementById(firstErrorId);
      el?.focus();
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReset = () => {
    handleLoanTypeClick(activeLoanType);
  };

  const handleEditValues = () => {
    const el = document.getElementById('field-loan-amount');
    el?.focus();
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handlePDFExport = () => {
    import('../types/exportToPDF').then(({ exportToPDF }) => {
      exportToPDF(
        { principal, rate, tenure, isTenureInMonths, emi, totalInterest, totalPayment },
        paymentSchedule
      );
    });
  };

  const handleExcelExport = () => {
    import('../types/exportToExcel').then(({ exportToExcel }) => {
      exportToExcel(
        { principal, rate, tenure, isTenureInMonths, emi, totalInterest, totalPayment },
        paymentSchedule
      );
    });
  };

  const sliderMax = activeLoanType === 'home' ? 10000000 : 2000000;
  const sliderStep = activeLoanType === 'home' ? 100000 : 50000;
  const rateMax = activeLoanType === 'personal' ? 20 : activeLoanType === 'car' ? 15 : 30;
  const tenureMax = isTenureInMonths
    ? (activeLoanType === 'personal' ? 60 : activeLoanType === 'car' ? 84 : 360)
    : (activeLoanType === 'personal' ? 5 : activeLoanType === 'car' ? 7 : 30);

  return (
    <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 dark:from-gray-950 dark:to-gray-900 min-h-screen pb-16 sm:pb-20 text-gray-900 dark:text-gray-100 transition-colors`}>
      <div className="w-full max-w-7xl mx-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

        <h2 className="text-xl sm:text-3xl font-light leading-tight text-center lg:text-left text-gray-800 dark:text-gray-100 mb-6">
          EMI Calculator for Home, Personal, Car & Credit Card Loans!
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* Calculator form */}
          <section
            aria-labelledby="calculator-heading"
            className="lg:col-span-7 bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-4 sm:p-6 lg:p-8 space-y-5 sm:space-y-6"
          >
            <h3 id="calculator-heading" className="sr-only">Loan details</h3>

            <div role="group" aria-label="Loan type" className="grid grid-cols-3 gap-2 sm:gap-3">
              {loanTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  aria-pressed={activeLoanType === type}
                  className={`min-h-[48px] rounded-xl px-2 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer
                    ${activeLoanType === type
                      ? 'bg-sky-600 text-white shadow-md ring-2 ring-offset-2 dark:ring-offset-gray-900 ring-sky-400'
                      : 'bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10'
                    }`}
                  onClick={() => handleLoanTypeClick(type)}
                >
                  {LOAN_TYPE_LABELS[type]}
                </button>
              ))}
            </div>

            <FormField
              id="field-loan-amount"
              label="Loan Amount"
              required
              error={touched.principal ? errors.principal : undefined}
            >
              {(fieldProps) => (
                <>
                  <CurrencyInput
                    {...fieldProps}
                    placeholder="Enter loan amount"
                    value={principal}
                    className="w-full min-h-[48px] border border-gray-300 dark:border-white/15 bg-white dark:bg-white/5 p-3 rounded-lg text-gray-900 dark:text-gray-100 text-base focus:ring-2 focus:ring-sky-400 focus:outline-none focus:border-sky-400"
                    onChange={setPrincipal}
                    onBlur={() => setTouched((t) => ({ ...t, principal: true }))}
                  />
                  <input
                    type="range"
                    aria-label={`Loan amount slider, currently ${formatCurrency(principal)}`}
                    min={0}
                    max={sliderMax}
                    step={sliderStep}
                    value={typeof principal === 'number' ? principal : 0}
                    onChange={(e) => setPrincipal(Number(e.target.value))}
                    onMouseUp={() => setTouched((t) => ({ ...t, principal: true }))}
                    onKeyUp={() => setTouched((t) => ({ ...t, principal: true }))}
                    className="w-full mt-3 accent-sky-600"
                  />
                </>
              )}
            </FormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-4">
              <FormField
                id="field-interest-rate"
                label="Interest Rate"
                required
                error={touched.rate ? errors.rate : undefined}
              >
                {(fieldProps) => (
                  <>
                    <RateInput
                      {...fieldProps}
                      value={rate}
                      placeholder="Annual rate (%)"
                      className="w-full min-h-[48px] border border-gray-300 dark:border-white/15 bg-white dark:bg-white/5 p-3 rounded-lg text-gray-900 dark:text-gray-100 text-base focus:ring-2 focus:ring-sky-400 focus:outline-none focus:border-sky-400"
                      onChange={setRate}
                      onBlur={() => setTouched((t) => ({ ...t, rate: true }))}
                    />
                    <input
                      type="range"
                      aria-label={`Interest rate slider, currently ${rate}%`}
                      value={typeof rate === 'number' ? rate : 0}
                      min={0}
                      max={rateMax}
                      step={0.1}
                      className="w-full mt-3 accent-sky-600"
                      onChange={(e) => setRate(Number(e.target.value))}
                      onMouseUp={() => setTouched((t) => ({ ...t, rate: true }))}
                      onKeyUp={() => setTouched((t) => ({ ...t, rate: true }))}
                    />
                  </>
                )}
              </FormField>

              <FormField
                id="field-loan-tenure"
                label="Loan Tenure"
                required
                error={touched.tenure ? errors.tenure : undefined}
              >
                {(fieldProps) => (
                  <>
                    <div className="flex items-center gap-2">
                      <TenureInput
                        {...fieldProps}
                        value={tenure}
                        placeholder={isTenureInMonths ? 'Months' : 'Years'}
                        className="w-full min-h-[48px] border border-gray-300 dark:border-white/15 bg-white dark:bg-white/5 p-3 rounded-lg text-gray-900 dark:text-gray-100 text-base focus:ring-2 focus:ring-sky-400 focus:outline-none focus:border-sky-400"
                        onChange={handleTenureChange}
                        onBlur={() => setTouched((t) => ({ ...t, tenure: true }))}
                      />
                      <div role="group" aria-label="Tenure unit" className="flex rounded-lg overflow-hidden flex-shrink-0 border border-gray-300 dark:border-white/15">
                        <button
                          type="button"
                          aria-pressed={!isTenureInMonths}
                          className={`min-h-[48px] px-3 text-sm font-medium cursor-pointer ${!isTenureInMonths ? 'bg-sky-600 text-white' : 'bg-blue-50 dark:bg-white/5 text-gray-700 dark:text-gray-200'}`}
                          onClick={() => handleUnitToggle(false)}>
                          Yr
                        </button>
                        <button
                          type="button"
                          aria-pressed={isTenureInMonths}
                          className={`min-h-[48px] px-3 text-sm font-medium cursor-pointer ${isTenureInMonths ? 'bg-sky-600 text-white' : 'bg-blue-50 dark:bg-white/5 text-gray-700 dark:text-gray-200'}`}
                          onClick={() => handleUnitToggle(true)}>
                          Mo
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      aria-label={`Loan tenure slider, currently ${tenure ?? 0} ${isTenureInMonths ? 'months' : 'years'}`}
                      value={typeof tenure === 'number' ? tenure : 0}
                      min={0}
                      max={tenureMax}
                      className="w-full mt-3 accent-sky-600"
                      onChange={(e) => handleTenureChange(Number(e.target.value))}
                      onMouseUp={() => setTouched((t) => ({ ...t, tenure: true }))}
                      onKeyUp={() => setTouched((t) => ({ ...t, tenure: true }))}
                    />
                  </>
                )}
              </FormField>
            </div>

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={handleCalculate}
                className="flex-1 min-h-[48px] bg-sky-600 hover:bg-sky-500 active:scale-[0.98] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-150 cursor-pointer"
              >
                Calculate
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[48px] px-5 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-700 dark:text-gray-200 font-medium rounded-lg transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>

            {/* Featured links: folded under the form on mobile, always reachable */}
            <div className="border-t border-gray-100 dark:border-white/10 pt-5">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
                Related tools &amp; guides
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm">
                <Link href="/credit-card" className="text-sky-700 dark:text-sky-400 hover:underline underline-offset-2">
                  → Credit Card EMI Calculator
                </Link>
                <Link href="/pre-payment" className="text-sky-700 dark:text-sky-400 hover:underline underline-offset-2">
                  → Prepayment &amp; Foreclosure Calculator
                </Link>
                <Link href="/comparison" className="text-sky-700 dark:text-sky-400 hover:underline underline-offset-2">
                  → Compare Loans Across Banks
                </Link>
                <Link href="/blog/emi-basics" className="text-sky-700 dark:text-sky-400 hover:underline underline-offset-2">
                  → How EMI Is Calculated
                </Link>
              </div>
            </div>
          </section>

          {/* Results summary */}
          <aside aria-labelledby="results-heading" className="lg:col-span-5">
            <div ref={resultsRef} tabIndex={-1} className="lg:sticky lg:top-24 space-y-4 sm:space-y-6 scroll-mt-24">
              <h3 id="results-heading" className="sr-only">EMI results</h3>

              <div className="bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-4 sm:p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <StatCard label="Monthly EMI" value={emi !== null ? formatCurrency(emi) : null} accent="accent" emphasis />
                  <StatCard label="Principal" value={emi !== null ? formatCurrency(principal) : null} accent="principal" />
                  <StatCard label="Total Interest" value={emi !== null ? formatCurrency(totalInterest) : null} accent="interest" />
                  <StatCard label="Total Payment" value={emi !== null ? formatCurrency(totalPayment) : null} accent="total" />
                </div>
                {emi !== null && (
                  <button
                    type="button"
                    onClick={handleEditValues}
                    className="text-sm font-medium text-sky-700 dark:text-sky-400 hover:underline underline-offset-2 cursor-pointer"
                  >
                    ✎ Edit values
                  </button>
                )}
              </div>

              <div className="bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-4 sm:p-6">
                <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
                  Principal vs Interest
                </h4>
                {emi !== null ? (
                  <LoanChart principal={principal} totalInterest={totalInterest} />
                ) : chartSkeleton}
              </div>
            </div>
          </aside>
        </div>

        {/* Amortization chart */}
        <div className="w-full mt-6 p-4 sm:p-6 lg:p-8 bg-white dark:bg-gray-900 shadow-xl rounded-2xl">
          <h3 className="text-lg sm:text-xl font-light text-gray-800 dark:text-gray-100 mb-4">
            Amortization Over Time
          </h3>
          {paymentSchedule.length > 0 ? (
            <AmortizationChart data={paymentSchedule} isTenureInMonths={isTenureInMonths} principal={principal} />
          ) : amortizationSkeleton}
        </div>

        {/* Payment schedule */}
        <div className="w-full mt-6 p-4 sm:p-6 lg:p-8 bg-white dark:bg-gray-900 shadow-xl rounded-2xl">
          <h3 className="text-lg sm:text-xl font-light text-gray-800 dark:text-gray-100 mb-4">
            Monthly Payment Schedule
          </h3>
          <AmortizationTable
            schedule={paymentSchedule}
            showAll={showAllMonths}
            onToggleShowAll={() => setShowAllMonths((v) => !v)}
          />

          <div className="mt-6 flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 w-full max-w-[95%] sm:max-w-[500px] mx-auto">
            {paymentSchedule.length > 0 ? (
              <>
                <button
                  type="button"
                  className="flex justify-center items-center min-h-[48px] w-full sm:w-auto px-6 text-sm sm:text-base font-medium
                            bg-sky-600 hover:bg-sky-500 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200
                             active:scale-[0.98] cursor-pointer"
                  onClick={handlePDFExport}>
                  <span>Download PDF</span>
                  <FaRegFilePdf className="ml-2.5 w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="flex justify-center items-center min-h-[48px] w-full sm:w-auto px-6
                            text-sm sm:text-base font-medium bg-sky-600 hover:bg-sky-500 text-white rounded-lg
                             shadow-md hover:shadow-lg transition-all duration-200 active:scale-[0.98] cursor-pointer"
                  onClick={handleExcelExport}>
                  <span>Download Excel</span>
                  <FaRegFileExcel className="ml-2.5 w-4 h-4" aria-hidden="true" />
                </button>
              </>
            ) : (
              <>
                <div className="w-full sm:w-auto h-12 bg-gray-200 dark:bg-white/10 rounded-lg animate-pulse" aria-hidden="true" />
                <div className="w-full sm:w-auto h-12 bg-gray-200 dark:bg-white/10 rounded-lg animate-pulse" aria-hidden="true" />
              </>
            )}
          </div>
        </div>

        {/* Static Educational Content - Always Visible for SEO */}
        <div className="w-full mt-6 p-4 sm:p-6 lg:p-8 bg-white dark:bg-gray-900 shadow-xl rounded-2xl space-y-6">
          <div>
            <h3 className='text-2xl font-light text-gray-800 dark:text-gray-100'>What is EMI?</h3>
            <p className='font-light mt-1 text-gray-700 dark:text-gray-300'><span className="text-red-500 mr-1">*</span>Fixed payment: An EMI is a fixed amount you pay to a lender on a specific date each month, making budgeting easier.</p>
            <p className='font-light mt-2 text-gray-700 dark:text-gray-300'><span className="text-red-500 mr-1">*</span>Covers principal and interest: Each payment is divided between paying down the original loan amount (principal) and the interest you owe.</p>
            <p className='font-light mt-2 text-gray-700 dark:text-gray-300'><span className="text-red-500 mr-1">*</span>Structured repayment: EMIs make large purchases, like a home or car, more manageable by spreading the cost over time instead of requiring a single large payment upfront.</p>
            <p className='font-light mt-2 text-gray-700 dark:text-gray-300'><span className="text-red-500 mr-1">*</span>QuickEMI is a free EMI Calculator India tool that lets you easily calculate your monthly repayments for various loans like personal loans, home loans, and car loans. Whether you&apos;re looking
              to plan your finances for a new car, a dream home, or a personal loan, our easy-to-use tool helps you calculate the loan EMI based on the principal amount, interest rate, and loan tenure.</p>

            <h3 className='text-2xl font-light mt-5 text-gray-800 dark:text-gray-100'>How is EMI calculated?</h3>
            <p className='font-light text-gray-700 dark:text-gray-300'><span className="text-red-500 mr-1">*</span><span className='font-normal'>Inputs:</span> You input the loan amount, the annual interest rate, and the loan tenure in year or months.</p>
            <p className='font-light mt-1 text-gray-700 dark:text-gray-300'><span className="text-red-500 mr-1">*</span><span className='font-normal'>Calculation:</span> The calculator uses a standard formula to compute the EMI: EMI = [P × R × (1+R)^N] / [(1+R)^N − 1]. </p>
            <p className='font-light ml-6 mt-1 text-gray-700 dark:text-gray-300'><span className="text-red-500 mr-1">*</span><span className='font-normal'>P =</span> Principal loan amount.</p>
            <p className='font-light ml-6 mt-1 text-gray-700 dark:text-gray-300'><span className="text-red-500 mr-1">*</span><span className='font-normal'>R =</span> Monthly interest rate (annual rate divided by 12 and then by 100).</p>
            <p className='font-light ml-6 mt-1 text-gray-700 dark:text-gray-300'><span className="text-red-500 mr-1">*</span><span className='font-normal'>N =</span> Loan tenure in months.</p>

            <h3 className='text-2xl font-light mt-5 text-gray-800 dark:text-gray-100'>Benefits</h3>
            <p className='font-light ml-6 mt-1 text-gray-700 dark:text-gray-300'><span className="text-red-500 mr-1">*</span><span className='font-normal'>Budgeting:</span> It helps you plan your finances by showing your fixed monthly payments in advance.</p>
            <p className='font-light ml-6 mt-1 text-gray-700 dark:text-gray-300'><span className="text-red-500 mr-1">*</span><span className='font-normal'>Informed Decisions:</span> It allows you to compare different loan options side-by-side to find the best fit for your financial needs.</p>
            <p className='font-light ml-6 mt-1 text-gray-700 dark:text-gray-300'><span className="text-red-500 mr-1">*</span><span className='font-normal'>Financial Planning:</span> Understanding the total interest cost and monthly payments helps in planning your repayment strategy.</p>

            <div className="mt-8 space-y-6">
              <h3 className='text-2xl font-light text-sky-600 dark:text-sky-400'>EMI Calculator Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 dark:bg-blue-500/10 p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-sky-700 dark:text-sky-300 mb-3">Multiple Loan Types</h4>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-center space-x-2"><span className="text-green-500">✓</span><span>Home Loan EMI Calculator</span></li>
                    <li className="flex items-center space-x-2"><span className="text-green-500">✓</span><span>Personal Loan EMI Calculator</span></li>
                    <li className="flex items-center space-x-2"><span className="text-green-500">✓</span><span>Car Loan EMI Calculator</span></li>
                    <li className="flex items-center space-x-2"><span className="text-green-500">✓</span><span>Credit Card EMI Calculator</span></li>
                  </ul>
                </div>

                <div className="bg-green-50 dark:bg-emerald-500/10 p-6 rounded-lg">
                  <h4 className="text-lg font-semibold text-sky-700 dark:text-sky-300 mb-3">Advanced Features</h4>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-center space-x-2"><span className="text-green-500">✓</span><span>Interactive Charts &amp; Graphs</span></li>
                    <li className="flex items-center space-x-2"><span className="text-green-500">✓</span><span>Detailed Payment Schedule</span></li>
                    <li className="flex items-center space-x-2"><span className="text-green-500">✓</span><span>PDF &amp; Excel Download</span></li>
                    <li className="flex items-center space-x-2"><span className="text-green-500">✓</span><span>Prepayment Analysis</span></li>
                  </ul>
                </div>
              </div>

              <h3 className='text-2xl font-light text-sky-600 dark:text-sky-400 mt-8'>Why Choose QuickEMI Calculator?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-sky-50 dark:from-sky-500/10 dark:to-sky-500/5 rounded-lg">
                  <div className="w-16 h-16 bg-sky-100 dark:bg-sky-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-sky-600 dark:text-sky-300" aria-hidden="true">🔒</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">100% Secure</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">No data is stored on our servers. All calculations happen in your browser.</p>
                </div>

                <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-emerald-500/10 dark:to-emerald-500/5 rounded-lg">
                  <div className="w-16 h-16 bg-green-100 dark:bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-green-600 dark:text-emerald-300" aria-hidden="true">⚡</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">Instant Results</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Get accurate EMI calculations in real-time as you adjust the parameters.</p>
                </div>

                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-500/10 dark:to-pink-500/5 rounded-lg">
                  <div className="w-16 h-16 bg-purple-100 dark:bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-purple-600 dark:text-purple-300" aria-hidden="true">📱</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">Mobile Friendly</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Calculate EMIs on any device — desktop, tablet, or smartphone.</p>
                </div>
              </div>

              <h3 className='text-2xl font-light text-sky-600 dark:text-sky-400 mt-8'>Frequently Asked Questions</h3>
              <div className="space-y-4">
                <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">What is the EMI calculation formula?</h4>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">EMI = [P × R × (1+R)^N] / [(1+R)^N-1], where P is the principal amount, R is the monthly interest rate, and N is the tenure in months.</p>
                </div>

                <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">How accurate is this EMI calculator?</h4>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">Our calculator uses standard banking formulas and provides highly accurate results. However, actual EMIs may vary slightly due to processing fees and other charges.</p>
                </div>

                <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">Can I use this for business loans?</h4>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">Yes, the EMI calculation formula works for all types of loans including business loans, education loans, and other term loans.</p>
                </div>
              </div>

              <h3 className='text-2xl font-light text-sky-600 dark:text-sky-400 mt-8'>EMI Planning Tips</h3>
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-amber-500/10 dark:to-orange-500/10 p-6 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-3">Smart EMI Management</h4>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm">
                      <li>• Keep EMIs under 40% of your monthly income</li>
                      <li>• Build an emergency fund before taking loans</li>
                      <li>• Compare interest rates from multiple lenders</li>
                      <li>• Consider prepayment options to save interest</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-3">Loan Selection Criteria</h4>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm">
                      <li>• Choose the lowest possible interest rate</li>
                      <li>• Understand processing fees and hidden charges</li>
                      <li>• Check for prepayment penalties</li>
                      <li>• Read loan terms and conditions carefully</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
