"use client";
import { useState,useEffect,useRef } from "react";
import dynamic from 'next/dynamic';
import CurrencyInput from "../utils/currencyInput";
import { formatCurrency } from "../types/formatCurrency";
import Link from 'next/link';
import { Inter } from 'next/font/google';
import RateInput from "../utils/rateInput";
import MonthInput from "../utils/mounthInput";
import SEO from '../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Prepayment Calculator" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const FaAnglesDown = dynamic(
  () => import('react-icons/fa6').then((mod) => mod.FaAnglesDown),
  { ssr: false, loading: () => <span>↓</span> }
);

type PrepaymentType = "reduceTenure" | "reduceEmi";

function calculateEMI(principal: number, annualRate: number, months: number) {
  const monthlyRate = annualRate / (12 * 100);
  return (
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1)
  );
}

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export default function LoanPrepaymentCalculator() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(8);
  const [tenure, setTenure] = useState(60);
  const [monthsPaid, setMonthsPaid] = useState(12);
  const [outstanding, setOutstanding] = useState(440000);
  const [partPayment, setPartPayment] = useState(50000);
  const [partPaymentMonth, setPartPaymentMonth] = useState(13);
  const [prepaymentType, setPrepaymentType] = useState<PrepaymentType>("reduceEmi");
  const [newEMI, setNewEMI] = useState<number | null>(null);
  const [newTenure, setNewTenure] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const handleToggle = () =>setMenuOpen(prev => !prev)
  const [comparison, setComparison] = useState<null | {
    originalEMI: number;
    newEMI: number;
    originalTenure: number;
    newTenure: number;
    originalInterest: number;
    newInterest: number;
    interestSaved: number;
  }>(null);
  const [forceclose, setForeclosure] = useState<null | {
    originalEMI: number;
    newEMI: number;
    originalTenure: number;
    newTenure: number;
    originalInterest: number;
    newInterest: number;
    interestSaved: number;
  }>(null);

  const [foreclosureRatePct, setForeclosureRatePct] = useState<number>(2);
  const [foreclosureBaseCharge, setForeclosureBaseCharge] = useState<number | null>(null);
  const [foreclosureGST, setForeclosureGST] = useState<number | null>(null);
  const [foreclosureTotalCost, setForeclosureTotalCost] = useState<number | null>(null);
  const [netSavingAfterCharges, setNetSavingAfterCharges] = useState<number | null>(null);

   useEffect(() => {
      if(!menuOpen) return;

      const handleClickOutside = (event: MouseEvent) => {
        if (
          menuRef.current && !menuRef.current.contains(event.target as Node)
        ){
          setMenuOpen(false)
        }
      };
      document.addEventListener('mousedown',handleClickOutside)
      return () => {
        document.removeEventListener('mousedown',handleClickOutside)
      };
    },[menuOpen]);

  const handleCalculate = () => {
    const monthlyRate = interestRate / (12 * 100);
    const originalEMI = calculateEMI(loanAmount, interestRate, tenure);
    const originalTotalPayable = originalEMI * tenure;
    const originalInterest = originalTotalPayable - loanAmount;
    const remainingTenure = tenure - monthsPaid;
    const remainingEMI = calculateEMI(outstanding, interestRate, remainingTenure);
    const newPrincipal = outstanding - partPayment;

    let newEMIVal: number;
    let newTenureVal: number;
    let newTotalPayable: number;

    const safe = (val: number) =>
      isFinite(val) && val > 0 ? Math.round(val) : 0;

    if (prepaymentType === "reduceEmi") {
      newEMIVal = calculateEMI(newPrincipal, interestRate, remainingTenure);
      newTenureVal = remainingTenure;
      newTotalPayable = newEMIVal * newTenureVal;
    } else {
      const emi = remainingEMI;
      const numerator = -Math.log(1 - (newPrincipal * monthlyRate) / emi);
      const denominator = Math.log(1 + monthlyRate);
      const rawTenure = numerator / denominator;

      newTenureVal =
        isFinite(rawTenure) && !isNaN(rawTenure)
          ? Math.round(rawTenure)
          : remainingTenure;

      newEMIVal = emi;
      newTotalPayable = newEMIVal * newTenureVal;
    }
    const newInterest = newTotalPayable - newPrincipal;
    const interestSaved = originalInterest - newInterest;

    setNewEMI(Math.round(safe(newEMIVal)));
    setNewTenure(safe(newTenureVal));
    setComparison({
      originalEMI: Math.round(safe(originalEMI)),
      newEMI: Math.round(safe(newEMIVal)),
      originalTenure: (safe(tenure)),
      newTenure: (safe(newTenureVal)),
      originalInterest: Math.round(safe(originalInterest)),
      newInterest: Math.round(safe(newInterest)),
      interestSaved: Math.round(safe(interestSaved)),
    });
  };

  const calculateForeclosureCharges = () => {
    const monthlyRate = interestRate / (12 * 100);
    const originalEMI = calculateEMI(loanAmount, interestRate, tenure);
    const originalTotalPayable = originalEMI * tenure;
    const originalInterest = originalTotalPayable - loanAmount;
    const remainingTenure = tenure - monthsPaid;
    const remainingEMI = calculateEMI(outstanding, interestRate, remainingTenure);
    const newPrincipal = outstanding - partPayment;
    const gstRate = 18 / 100;

    let newEMIVal: number;
    let newTenureVal: number;
    let newTotalPayable: number;

    const safe = (val: number) =>
      isFinite(val) && val > 0 ? Math.round(val) : 0;

    if (prepaymentType === "reduceEmi") {
      newEMIVal = calculateEMI(newPrincipal, interestRate, remainingTenure);
      newTenureVal = remainingTenure;
      newTotalPayable = newEMIVal * newTenureVal;
    } else {
      const emi = remainingEMI;
      const numerator = -Math.log(1 - (newPrincipal * monthlyRate) / emi);
      const denominator = Math.log(1 + monthlyRate);
      const rawTenure = numerator / denominator;

      newTenureVal =
        isFinite(rawTenure) && !isNaN(rawTenure)
          ? Math.round(rawTenure)
          : remainingTenure;

      newEMIVal = emi;
      newTotalPayable = newEMIVal * newTenureVal;
    }
    const newInterest = newTotalPayable - newPrincipal;
    const interestSaved = originalInterest - newInterest;
    const baseCharge = outstanding * (foreclosureRatePct / 100);
    const gstCharge = baseCharge * gstRate;
    const totalForeclosure = baseCharge + gstCharge;
    const netSaved = interestSaved - totalForeclosure;

    setForeclosureBaseCharge(Math.round(safe(baseCharge)));
    setForeclosureGST(Math.round(safe(gstCharge)));
    setForeclosureTotalCost(Math.round(safe(totalForeclosure)));
    setNetSavingAfterCharges(Math.round(safe(netSaved)));
    setForeclosure({
      originalEMI: Math.round(safe(originalEMI)),
      newEMI: Math.round(safe(newEMIVal)),
      originalTenure: (safe(tenure)),
      newTenure: (safe(newTenureVal)),
      originalInterest: Math.round(safe(originalInterest)),
      newInterest: Math.round(safe(newInterest)),
      interestSaved: Math.round(safe(interestSaved)),
    });
  };

  return (
    <>
    <SEO
      title="Loan Prepayment Calculator — Save on Interest | EMI Calculator India"
      description="See how much interest and tenure you save by prepaying your loan. Compare reduce-EMI vs reduce-tenure strategies, with foreclosure charges and tax impact."
      pathname="/pre-payment"
      structuredData={[breadcrumbSchema]}
    />
    <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900 `}>
      <div className="w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto p-4 sm:p-8 bg-white shadow-xl rounded-xl space-y-6">
        <div className="relative flex items-start justify-between w-full mb-6">
          <div className="flex-1">
            <Breadcrumbs items={breadcrumbItems} />
            <h1 className="text-lg sm:text-2xl font-light leading-tight">
              EMI Calculator with Prepayments,Forceclosecharge & Taxes
            </h1>
          </div>
          <div className="flex-shrink-0 font-light hidden md:block">
            <button
              onClick={handleToggle}
              className="flex items-center gap-2 bg-sky-600 text-white px-4 py-2
               rounded-md hover:bg-sky-400 focus:outline-none cursor-pointer transition">
              Loan Options
              <FaAnglesDown
                className={`text-white transition-transform duration-300 ${menuOpen ? "rotate-180" : ""}`}
              />
            </button>
            {menuOpen && (
              <div ref={menuRef}
                className="
          absolute right-0 mt-2 w-48
          bg-white text-blue-700 rounded-md shadow-lg border border-gray-200 z-50
          sm:w-40 sm:right-0
          md:w-44 md:right-2
          lg:w-48 lg:right-0
        "
                onMouseLeave={() => setMenuOpen(false)}
              >
                <Link
                  href="/comparison"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 hover:bg-blue-200 transition"
                >
                  Compare Loan
                </Link>
                <Link
                  href="/credit-card"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 hover:bg-blue-100 transition"
                >
                  Credit Card EMI
                </Link>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="bg-white rounded-lg shadow-2xl p-6 border-l-2 border-blue-500 w-full">
            <h2 className="text-2xl font-light text-blue-400 mb-4">Original Loan Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="font-light">
                <label className="block text-black mb-1">Outstanding Principal <span className="text-red-500">*</span></label>
                <div className="flex">
                  <CurrencyInput
                    placeholder="₹ Amount"
                    value={loanAmount}
                    className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300"
                    onChange={setLoanAmount} />
                </div>
              </div>
              <div className="font-light">
                <label className="block text-black mb-1">Interest Rate (%) <span className="text-red-500">*</span></label>
                <div className="flex">
                  <RateInput
                    value={interestRate ?? null}
                    className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300"
                    onChange={setInterestRate} />
                </div>
              </div>
              <div className="font-light">
                <label className="block text-black mb-1">Remaining Tenure (months) <span className="text-red-500">*</span></label>
                <MonthInput
                  value={tenure ?? null}
                  className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300"
                  onChange={setTenure}
                />
              </div>
            </div>
          </div>
          <div className='absolute top-25 right-5'>
          </div>
          <div className="bg-white rounded-lg shadow-xl p-6 border-l-2 border-blue-500 w-full">
            <h2 className="text-2xl font-light text-blue-400 mb-4">Current Loan Status</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="font-light">
                <label className="block text-black mb-1">Months Paid <span className="text-red-500">*</span></label>
                <MonthInput
                  value={monthsPaid ?? null}
                  className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300"
                  onChange={setMonthsPaid} />
              </div>
              <div className="font-light">
                <label className="block text-black mb-1">Outstanding Amount <span className="text-red-500">*</span></label>
                <div className="flex">
                  <CurrencyInput
                    placeholder="₹ Left"
                    value={outstanding}
                    className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300"
                    onChange={setOutstanding} />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-xl p-6 border-l-2 border-blue-500 w-full">
            <h2 className="text-2xl font-light text-blue-400 mb-4">Extra / Part Payment</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="font-light">
                <label className="block text-black mb-1">Extra Payment Amount <span className="text-red-500">*</span></label>
                <div className="flex">
                  <CurrencyInput
                    placeholder="₹ Extra"
                    value={partPayment}
                    className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300"
                    onChange={setPartPayment} />
                </div>
              </div>
              <div className="font-light">
                <label className="block text-black mb-1">Payment Month <span className="text-red-500">*</span></label>
                <MonthInput
                  value={partPaymentMonth ?? null}
                  className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300"
                  onChange={setPartPaymentMonth} />
              </div>
              <div className="sm:col-span-2 font-light">
                <label className="block text-black mb-1 font-light">Prepayment Type <span className="text-red-500">*</span></label>
                <select
                  value={prepaymentType}
                  className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300"
                  onChange={(e) => setPrepaymentType(e.target.value as PrepaymentType)}>
                  <option value="reduceEmi">Reduce EMI</option>
                  <option value="reduceTenure">Reduce Tenure</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center">
          <button
            onClick={handleCalculate}
            className="py-2 px-8 bg-sky-600 hover:bg-sky-400 text-white rounded shadow-lg transition-colors cursor-pointer">
            Calculate
          </button>
        </div>
        {newEMI !== null && newTenure !== null && (
          <div className="bg-white rounded-lg shadow-xl p-6 mt-6 text-center border-t-2 border-blue-500">
            <p className="text-xl font-light text-green-700">
              New EMI: <span className="text-gray-800">{formatCurrency(newEMI)}</span> | Tenure: <span className="text-gray-900">{newTenure} months</span>
            </p>
          </div>
        )}
        {comparison && (
          <div className="bg-white rounded-lg shadow-xl p-6 mt-6 text-black">
            <h2 className="text-2xl font-light text-center text-blue-400 mb-4">Before vs After Comparison</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="text-teal-600 font-light text-lg text-center">Original</h3>
                <div className="mt-3 space-y-2">
                  <div className="flex justify-between font-light">
                    <span>EMI:</span>
                    <span>{formatCurrency(comparison.originalEMI)}</span>
                  </div>
                  <div className="flex justify-between font-light">
                    <span>Tenure (mo):</span>
                    <span>{comparison.originalTenure}</span>
                  </div>
                  <div className="flex justify-between font-light">
                    <span>Total Interest:</span>
                    <span>{formatCurrency(comparison.originalInterest)}</span>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h3 className="text-purple-600 font-light text-lg text-center">After Extra Payment</h3>
                <div className="mt-3 space-y-2">
                  <div className="flex justify-between font-light">
                    <span>New EMI:</span>
                    <span>{formatCurrency(comparison.newEMI)}</span>
                  </div>
                  <div className="flex justify-between font-light">
                    <span>New Tenure (mo):</span>
                    <span>{comparison.newTenure}</span>
                  </div>
                  <div className="flex justify-between font-light">
                    <span>New Interest:</span>
                    <span>{formatCurrency(comparison.newInterest)}</span>
                  </div>
                  <div className="border-t mt-2 pt-2 flex justify-between font-light">
                    <span>Interest Saved:</span>
                    <span className="text-green-700">{formatCurrency(comparison.interestSaved)}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2 mt-7">
              <label className="text-gray-700 font-light">Foreclosure Charge Rate (%)</label>
              <div className="flex items-center justify-center space-x-2 mt-1">
                <RateInput
                  value={foreclosureRatePct ?? null}
                  onChange={setForeclosureRatePct}
                  className="w-full sm:w-80 border border-blue-200 p-2 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300"
                />
                <button
                  onClick={calculateForeclosureCharges}
                  className="py-1 px-6 bg-sky-600 hover:bg-sky-400 text-white rounded shadow-lg transition-colors cursor-pointer">
                  Click
                </button>
              </div>
            </div>
          </div>
        )}
        {forceclose && (
          <div className="mt-6 mx-5">
            <section className="bg-white shadow-xl rounded-lg p-6 text-black">
              <h2 className="text-xl font-light mb-4 text-center">
                Foreclosure Charges Breakdown
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex justify-between">
                  <span>Base Foreclosure Charge ({foreclosureRatePct}%):</span>
                  <span>{formatCurrency(foreclosureBaseCharge!)}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST @ 18%:</span>
                  <span>{formatCurrency(foreclosureGST!)}</span>
                </div>
                <div className="flex justify-between font-light">
                  <span>Total Foreclosure Cost:</span>
                  <span>{formatCurrency(foreclosureTotalCost!)}</span>
                </div>
                <div className="flex justify-between text-green-700 font-light">
                  <span>Net Savings after Charges:</span>
                  <span>{formatCurrency(netSavingAfterCharges!)}</span>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
    </>
  );
}

