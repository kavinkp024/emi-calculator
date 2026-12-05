"use client";
import React, { useState, useEffect } from "react";
import { formatCurrency } from "../types/formatCurrency";
import dynamic from 'next/dynamic';
import SEO from '../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Loan Comparison" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);
import { IoClose } from "react-icons/io5";
import { Inter } from 'next/font/google';
import Link from "next/link";
import CurrencyInput from "../utils/currencyInput";
import RateInput from "../utils/rateInput";
import TenureInput from "../utils/tenure";

const FaAnglesDown = dynamic(
    () => import('react-icons/fa6').then((mod) => mod.FaAnglesDown),
    { ssr: false, loading: () => <span>↓</span> }
);
const FaRegSquarePlus = dynamic(
    () => import('react-icons/fa6').then((mod) => mod.FaRegSquarePlus),
    { ssr: false, loading: () => <span>+</span> }
);
const FaSearchengin = dynamic(
    () => import('react-icons/fa6').then((mod) => mod.FaSearchengin),
    { ssr: false, loading: () => <span>🔍</span> }
);
interface Loan {
    id: number;
    principal: number | null;
    rate: number | null;
    tenure: number | null;
    emi?: number | null;
    totalInterest?: number | null;
    totalPayment?: number | null;
    processingfee?: number | string;
    bankName: string;
}

const inter = Inter({ subsets: ['latin'], display: 'swap' });
const Comparison = () => {
    const [loans, setLoans] = useState<Loan[]>([
        { id: 1, principal: null, rate: null, tenure: null, processingfee: null, bankName: "" },
    ]);
    const [nextId, setNextId] = useState<number>(2);
    const [isTenureInMonths, setIsTenureInMonths] = useState<boolean>(false);
    const [showComparison, setShowComparison] = useState<boolean>(false);
    const [bestLoanId, setBestLoanId] = useState<number | null>(null);
    const [highestLoanId, setHighestLoanId] = useState<number | null>(null);
    const [errors, setErrors] = useState<Record<number, string>>({});
    const [menuOpen, setMenuOpen] = useState(false);


    const handleLoanChange = (id: number, field: keyof Loan, value: string | number) => {
        setLoans((prevLoans) =>
            prevLoans.map((loan) => {
                if (loan.id !== id) return loan;
                let newValue = value;
                if (typeof value === "string" && field === "principal") {
                    const numeric = value.replace(/[^0-9]/g, "");
                    newValue = numeric ? Number(numeric) : null;
                }
                if (field === "bankName" || field === "processingfee") {
                    return { ...loan, [field]: value };
                }
                return { ...loan, [field]: newValue };
            })
        );
    };

    const handleAddLoan = () => {
        if (loans.length < 3) {
            setLoans([
                ...loans,
                { id: nextId, principal: null, rate: null, tenure: null, processingfee: null, bankName: "" },
            ]);
            setNextId(nextId + 1);
            setShowComparison(false);
        }
    };

    const handleTenureChange = (val: number | null, id: number) => {
        if (val === null) {
            handleLoanChange(id, "tenure", null);
            return;
        }

        const min = 1;
        const max = isTenureInMonths ? 360 : 30;
        handleLoanChange(id, "tenure", Math.max(min, Math.min(max, val)));
    };

    const handleRemoveLoan = (id: number) => {
        if (loans.length === 1) return;
        setLoans(loans.filter((loan) => loan.id !== id));
        setShowComparison(false);
    };

    const handleUnitToggle = (toMonths: boolean) => {
        if (toMonths !== isTenureInMonths) {
            setLoans((prevLoans) =>
                prevLoans.map((loan) => {
                    let newTenureValue = loan.tenure;
                    if (toMonths) {
                        newTenureValue = loan.tenure && loan.tenure > 0 ? loan.tenure * 12 : 0;
                        if (newTenureValue > 360) newTenureValue = 360;
                    } else {
                        newTenureValue = loan.tenure && loan.tenure > 0 ? Math.round(loan.tenure / 12) : 0;
                        if (newTenureValue < 1 && loan.tenure > 0) newTenureValue = 1;
                        if (newTenureValue > 30) newTenureValue = 30;
                    }
                    return { ...loan, tenure: newTenureValue };
                })
            );
            setIsTenureInMonths(toMonths);
        }
    };

    const calculateLoanDetails = (loan: Loan) => {
        const monthlyRate = loan.rate / (12 * 100);
        const totalMonths = isTenureInMonths ? loan.tenure : loan.tenure * 12;
        let emiValue = 0;
        if (totalMonths > 0 && monthlyRate === 0) {
            emiValue = loan.principal / totalMonths;
        } else if (totalMonths > 0) {
            emiValue =
                (loan.principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
        }
        const totalPayment = emiValue * totalMonths;
        const totalInterestPayable = totalPayment - loan.principal;

        return {
            ...loan,
            emi: isFinite(emiValue) ? Number(emiValue.toFixed(2)) : null,
            totalInterest: isFinite(totalInterestPayable) ? Number(totalInterestPayable.toFixed(2)) : null,
            totalPayment: isFinite(totalPayment) ? Number(totalPayment.toFixed(2)) : null,
        };
    };

    const handleCompareClick = () => {
        const newErrors: Record<number, string> = {};
        loans.forEach((loan) => {
            if (
                !loan.bankName.trim() ||
                loan.principal === null ||
                isNaN(Number(loan.principal)) ||
                loan.rate === null ||
                isNaN(Number(loan.rate)) ||
                loan.tenure === null ||
                isNaN(Number(loan.tenure))
            ) {
                newErrors[loan.id] = "All required fields must be filled.";
            }
        });

        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) {
            setShowComparison(false);
            return;
        }
        const updatedLoans = loans.map((loan) => calculateLoanDetails(loan));
        setLoans(updatedLoans);
        setShowComparison(true);
    };

    useEffect(() => {
        if (showComparison) {
            let minInterest = Infinity;
            let maxInterest = -1;
            let bestLoanId: number | null = null;
            let highestLoanId: number | null = null;
            loans.forEach((loan) => {
                if (loan.totalInterest !== null && loan.totalInterest < minInterest) {
                    minInterest = loan.totalInterest;
                    bestLoanId = loan.id;
                }
                if (loan.totalInterest !== null && loan.totalInterest > maxInterest) {
                    maxInterest = loan.totalInterest;
                    highestLoanId = loan.id;
                }
            });
            setBestLoanId(bestLoanId);
            setHighestLoanId(highestLoanId);
        }
    }, [loans, showComparison]);

    const LoanComparisonBarChart = dynamic(
        () => import('../components/LoanComparisonBarChart'),
        { ssr: false }
    );

    return (
        <>
        <SEO
            title="Loan Comparison Calculator — Compare EMI Across Banks | EMI Calculator India"
            description="Compare EMI, interest rate, and total cost across multiple loan offers side-by-side. Free loan comparison calculator with charts to help you pick the cheapest loan."
            pathname="/comparison"
            structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <main className="w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto p-4 sm:p-8 bg-white shadow-xl rounded-xl space-y-4">
                <div className="relative flex items-start justify-between w-full mb-6">
                    <div className="flex-1">
                        <Breadcrumbs items={breadcrumbItems} />
                        <h1 className="text-lg sm:text-2xl font-light leading-tight">
                            Loan Comparison With Comparisontable & ComparisonChart
                        </h1>
                    </div>
                    <div className="flex-shrink-0 font-light hidden md:block">
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="flex items-center gap-2 bg-sky-700 text-white px-4 py-2 rounded-md hover:bg-sky-500 focus:outline-none cursor-pointer transition"
                        >
                            Loan Options
                            <FaAnglesDown
                                className={`text-white transition-transform duration-300 ${menuOpen ? "rotate-180" : ""}`}
                            />
                        </button>
                        {menuOpen && (
                            <div
                                className="
                                   absolute right-0 mt-2 w-48
                                    bg-white text-blue-700 rounded-md shadow-lg border border-gray-200 z-50
                                     sm:w-40 sm:right-0
                                     md:w-44 md:right-2
                                     lg:w-48 lg:right-0"
                                onMouseLeave={() => setMenuOpen(false)}>
                                <Link
                                    href="/pre-payment"
                                    onClick={() => setMenuOpen(false)}
                                    className="block px-4 py-2 hover:bg-blue-100 transition">
                                    Prepayment Loan
                                </Link>
                                <Link
                                    href="/credit-card"
                                    onClick={() => setMenuOpen(false)}
                                    className="block px-4 py-2 hover:bg-blue-100 transition">
                                    Credit Card EMI
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
                {loans.map((loan) => (
                    <React.Fragment key={loan.id}>
                        <div className="bg-white rounded-lg shadow-2xl p-5 sm:p-6 border-l-2 border-sky-500 mb-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg sm:text-xl font-light text-sky-700">
                                    Loan #{loan.id}
                                </h2>
                                <button
                                    onClick={() => handleRemoveLoan(loan.id)}
                                    className="text-red-400 px-2 py-1 rounded text-xl font-light transition"
                                >
                                    <IoClose />
                                </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="font-light">
                                    <label className="block text-gray-700 mb-1 font-light">
                                        Bank/Lender Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={loan.bankName}
                                        onChange={(e) => handleLoanChange(loan.id, "bankName", e.target.value)}
                                        placeholder="Enter bank name"
                                        className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300" />
                                </div>
                                <div className="font-light">
                                    <label className="block text-gray-700 mb-1">
                                        Loan Amount (₹) <span className="text-red-500">*</span>
                                    </label>
                                    <CurrencyInput
                                        value={loan.principal ?? null}
                                        onChange={(val) => handleLoanChange(loan.id, "principal", val)}
                                        placeholder="Enter loan amount"
                                        className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300"
                                        max={10000000}
                                    />
                                </div>
                                <div className="font-light">
                                    <label className="block text-gray-700 mb-1 font-light">
                                        Interest Rate (%) <span className="text-red-500">*</span>
                                    </label>
                                    <RateInput
                                        value={loan.rate ?? 0}
                                        onChange={(val) => handleLoanChange(loan.id, "rate", val)}
                                        placeholder="Annual Interest Rate"
                                        className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300 font-light"
                                        max={30} />
                                </div>
                                <div className="font-light">
                                    <label className="block text-gray-700 mb-1">
                                        Loan Tenure <span className="text-red-500">*</span>
                                    </label>
                                    <div className="flex gap-2">
                                        <TenureInput
                                            value={loan.tenure ?? null}
                                            onChange={(val) => handleTenureChange(val, loan.id)}
                                            placeholder={`Tenure in ${isTenureInMonths ? "months" : "years"}`}
                                            className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300"
                                        />
                                        <div className="grid grid-cols-2 sm:grid-cols-2 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl w-40 mx-auto rounded-lg overflow-hidden">
                                            <button
                                                className={`py-1 sm:py-1 w-full text-center transition-colors duration-200 ${!isTenureInMonths ? 'bg-sky-600 text-white' : 'bg-sky-300 text-white'
                                                    } border-b sm:border-b-0 sm:border-r border-gray-300 cursor-pointer`}
                                                onClick={() => handleUnitToggle(false)}
                                            >
                                                Yr
                                            </button>
                                            <button
                                                className={`py-1 sm:py-1 w-full text-center transition-colors duration-200 
                                                    ${isTenureInMonths ? 'bg-sky-600 text-white' : 'bg-sky-300 text-white'
                                                    } border-gray-300 cursor-pointer`}
                                                onClick={() => handleUnitToggle(true)}
                                            >
                                                Mo
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="font-light">
                                    <label className="block text-gray-700 mb-1">
                                        Processing Fee <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        value={loan.processingfee ?? ""}
                                        onChange={(e) => handleLoanChange(loan.id, "processingfee", e.target.value)}
                                        placeholder="e.g., 5000 or 1%"
                                        className="w-full sm:w-80 border border-blue-200 p-1 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300" />
                                    <span className="px-2 py-1 bg-blue-200 font-light rounded-lg ml-2">% or ₹</span>
                                </div>
                                {errors[loan.id] && <p className="text-red-500 text-sm italic mt-2">{errors[loan.id]}</p>}
                            </div>
                        </div>
                    </React.Fragment>
                ))}
                <div className="mt-6 flex flex-row justify-center gap-4 w-full px-3 mx-auto">
                    <button
                        className="flex justify-center items-center w-auto px-3 py-1 sm:px-5 sm:py-3 text-xs sm:text-base bg-sky-600 hover:bg-sky-500 text-white rounded-md transition-colors cursor-pointer"
                        onClick={handleAddLoan}
                    >
                        Add Loan <FaRegSquarePlus className="ml-2" />
                    </button>

                    <button
                        className="flex justify-center items-center w-auto px-3 py-1 sm:px-5 sm:py-3 text-xs sm:text-base bg-sky-600 hover:bg-sky-500 text-white rounded-md transition-colors cursor-pointer"
                        onClick={handleCompareClick}
                    >
                        Compare Loans <FaSearchengin className="ml-2" />
                    </button>
                </div>
                <div>
                    <h2 className="text-2xl font-light">What is Comparison?</h2>
                    <p className="font-light"><span className="text-red-500 ml-1">*</span>EMI comparison is the process of evaluating different loan offers from various lenders by
                        calculating and contrasting their Equated Monthly Installments (EMIs). The primary goal is
                        to determine the most affordable and suitable repayment plan based on one budget and financial goals.
                    </p>
                    <p className="mt-5 font-light"> <span className="text-red-500 ml-1">*</span>
                        The key factors involved in EMI comparison are the principal loan amount (P), the interest rate (R),
                        and the loan tenure (N). Lenders offer different rates and terms, so comparing the resulting
                        EMIs helps a borrower save money on interest and manage their monthly cash flow effectively.
                    </p>
                    <h2 className="text-2xl mt-5 font-light">Example of EMI Comparison</h2>
                    <p><span className="text-red-500 ml-1">*</span>Suppose a person, Ravi, wants to borrow ₹7,00,000 for a car loan with a repayment period of 5 years (60 months). He checks offers from two different banks:</p>
                    <p><span className="text-red-500 ml-1">*</span>Lender=Bank A, Principal(P)=₹7,00,000, Annual Interest Rate=9%, Tenure(N)=5 years, MonthlyEMI(approx.)=₹14,516, TotalInterestPaid=₹1,70,960, Total Repayment=₹8,70,960.</p>
                    <p><span className="text-red-500 ml-1">*</span>Lender=Bank B, Principal(P)=₹7,00,000, Annual Interest Rate=11%, Tenure(N)=5 years, MonthlyEMI(approx.)=₹15,227, TotalInterestPaid=₹2,13,620, Total Repayment=₹9,13,620.</p>

                    <h2 className="text-xl mt-3 font-light">Comparison Analysis:</h2>
                    <span className="text-red-500 ml-1">*</span><span className="underline underline-offset-2 text-green-700">Monthly Outflow:</span> Bank A has a lower monthly EMI of ₹14,516, which is ₹711 less than Bank B EMI of ₹15,227.
                    <p className="mt-1 font-light"><span className="text-red-500 ml-1">*</span><span className="underline underline-offset-2 text-green-700">Total Cost:</span> Over the entire 5-year tenure, Ravi would pay a total of ₹42,660 more in interest with Bank B than with Bank A (₹2,13,620 - ₹1,70,960).</p>
                    <p className="mt-1 font-light"><span className="text-red-500 ml-1">*</span><span className="underline underline-offset-2 text-green-700"> Decision:</span>  By comparing the EMIs, Ravi can see that Bank A offers a better deal, resulting in significant savings on the overall interest cost.</p>
                    <h2 className="text-2xl mt-5 font-light">How to Perform an EMI Comparison</h2>
                    <p className="text-lg font-light">Online EMI calculators are the most common and error-free tools for this purpose. </p>
                    <p className="mt-1 font-light"><span className="text-red-500 ml-1">*</span>Gather Information: Collect the principal amount, interest rate, and loan tenure for each offer you want to compare.</p>
                    <p className="mt-1 font-light"><span className="text-red-500 ml-1">*</span>Use an Online Calculator: Input the details for each loan option into an EMI calculator.</p>
                    <p className="mt-1 font-light"><span className="text-red-500 ml-1">*</span>Analyze Results: Compare the resulting monthly EMI amounts, the total interest payable, and the total repayment amount to make an informed financial decision.</p>
                    <p className="mt-1 font-light"><span className="text-red-500 ml-1">*</span>Comparing EMIs ensures you choose a loan that is not only manageable within your monthly budget but also cost-effective in the long run. </p>
                </div>
            </main>
            {
                showComparison && (
                    <section className="w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto mt-6 p-4 sm:p-8 bg-white shadow-xl rounded-xl space-y-6">
                        <div className="w-full overflow-x-auto">
                            <table className="w-full min-w-[600px] sm:min-w-full text-sm text-center border border-gray-200">
                                <thead className="bg-sky-600 text-white">
                                    <tr>
                                        <th className="py-2 px-4">Loan</th>
                                        <th className="py-2 px-4">Bank</th>
                                        <th className="py-2 px-4">Principal (₹)</th>
                                        <th className="py-2 px-4">Rate (%)</th>
                                        <th className="py-2 px-4">Tenure</th>
                                        <th className="py-2 px-4">EMI (₹)</th>
                                        <th className="py-2 px-4">Interest (₹)</th>
                                        <th className="py-2 px-4">Total (₹)</th>
                                        <th className="py-2 px-4">Processing Fee</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loans.map((loan) => (
                                        <tr
                                            key={loan.id}
                                            className={`text-center ${bestLoanId === loan.id
                                                ? "bg-green-200 border-l-1 border-green-500 hover:bg-green-300"
                                                : highestLoanId === loan.id
                                                    ? "bg-red-200 border-l-1 border-red-500 hover:bg-red-300"
                                                    : ""
                                                }`}
                                        >
                                            <td className="py-2 px-4">Loan {loan.id}</td>
                                            <td >{loan.bankName}</td>
                                            <td >{formatCurrency(loan.principal)}</td>
                                            <td >{loan.rate}</td>
                                            <td >{loan.tenure}</td>
                                            <td >{formatCurrency(loan.emi)}</td>
                                            <td >{formatCurrency(loan.totalInterest)}</td>
                                            <td >{formatCurrency(loan.totalPayment)}</td>
                                            <td >
                                                {typeof loan.processingfee === "string" && loan.processingfee.includes("%")
                                                    ? loan.processingfee
                                                    : formatCurrency(Number(loan.processingfee))}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="my-10 bg-white p-4 rounded-lg shadow">
                            <LoanComparisonBarChart loans={loans.filter((loan) => loan.emi !== null)} />
                        </div>
                    </section>
                )
            }
        </div>
        </>
    );
};


export default Comparison;
