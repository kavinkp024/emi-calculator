"use client";
import React, { useState, useEffect, useMemo, Suspense, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { formatCurrency } from '../types/formatCurrency';
import CurrencyInput from '../utils/currencyInput';
import { Inter } from 'next/font/google';
import SEO from '../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Credit Card EMI Calculator" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const FaAnglesDown = dynamic(
    () => import('react-icons/fa6').then((mod) => mod.FaAnglesDown),
    { ssr: false }
);
const FaAngleUp = dynamic(
    () => import('react-icons/fa6').then((mod) => mod.FaAngleUp),
    { ssr: false }
);
const FaRegFilePdf = dynamic(
    () => import('react-icons/fa6').then((mod) => mod.FaRegFilePdf),
    { ssr: false }
);
const FaRegFileExcel = dynamic(
    () => import('react-icons/fa6').then((mod) => mod.FaRegFileExcel),
    { ssr: false }
);
const inter = Inter({ subsets: ['latin'], display: 'swap' });

const LoanChart = dynamic(() => import('../components/LoanChart'), { ssr: false });
const AmortizationChart = dynamic(() => import('../components/AmortizationChart'), { ssr: false });

const CreditCardCalculator = () => {
    const [principal, setPrincipal] = useState(50000);
    const [rate, setRate] = useState(4);
    const [tenure, setTenure] = useState(2);
    const [isTenureInMonths, setIsTenureInMonths] = useState(false);
    const [totalPayment, setTotalPayment] = useState<number | null>(null);
    const [emi, setEmi] = useState<number | null>(null);
    const [totalInterest, setTotalInterest] = useState<number | null>(null);
    const totalMonthsForCalculation = useMemo(
        () => (isTenureInMonths ? tenure : tenure * 12),
        [tenure, isTenureInMonths]
    );
    const [showAllMonths, setShowAllMonths] = useState(false);

    const handleTenureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(e.target.value);
        const min = 1;
        const max = isTenureInMonths ? 60 : 5;
        setTenure(Math.max(min, Math.min(max, value)));
    };

    const handleUnitToggle = (months: boolean) => {
        if (months !== isTenureInMonths) {
            setTenure(prevTenure => {
                let newTenureValue = prevTenure;
                if (months) {
                    newTenureValue = prevTenure * 12;
                    if (newTenureValue > 60) newTenureValue = 60;
                } else {
                    newTenureValue = Math.round(prevTenure / 12);
                    if (newTenureValue < 1) newTenureValue = 1;
                    if (newTenureValue > 5) newTenureValue = 5;
                }
                return newTenureValue;
            });
            setIsTenureInMonths(months);
        }
    };

    const calculateEMI = useCallback(() => {
        const monthlyRate = rate / (12 * 100);
        if (monthlyRate === 0) {
            setEmi(principal / totalMonthsForCalculation);
            return;
        }

        const emiValue =
            (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonthsForCalculation)) /
            (Math.pow(1 + monthlyRate, totalMonthsForCalculation) - 1);

        setEmi(Number(emiValue.toFixed(2)));
    }, [principal, rate, totalMonthsForCalculation]);

    const calculateTotalInterest = useCallback(() => {
        if (emi !== null) {
            const totalPayment = emi * totalMonthsForCalculation;
            const totalInterestPayable = totalPayment - principal;
            setTotalInterest(Number(totalInterestPayable.toFixed(2)));
            setTotalPayment(Number(totalPayment.toFixed(2)));
        }
    }, [emi, principal, totalMonthsForCalculation]);

    const paymentSchedule = useMemo(() => {
        if (emi === null) return [];
        let remainingPrincipal = principal;
        const monthlyRate = rate / (12 * 100);
        const schedule = [];
        for (let month = 1; month <= totalMonthsForCalculation; month++) {
            const interestPaid = remainingPrincipal * monthlyRate;
            const principalPaid = emi - interestPaid;
            const endPrincipal = remainingPrincipal - principalPaid;
            schedule.push({
                month,
                interest: Number(interestPaid.toFixed(2)),
                principal: Number(principalPaid.toFixed(2)),
                total: Number((principalPaid + interestPaid).toFixed(2)),
                remainingPrincipal: Number(endPrincipal.toFixed(2)),
            });
            remainingPrincipal = endPrincipal;
        }
        return schedule;
    }, [emi, principal, rate, totalMonthsForCalculation]);

    useEffect(() => {
        calculateEMI();
    }, [calculateEMI]);

    useEffect(() => {
        calculateTotalInterest();
    }, [calculateTotalInterest]);

    const handlePDFExport = () => {
        import('../types/exportToPDF').then(({ exportToPDF }) => {
            setTimeout(() => {
                exportToPDF(
                    {
                        principal,
                        rate,
                        tenure,
                        isTenureInMonths,
                        emi,
                        totalInterest,
                        totalPayment,
                    },
                    paymentSchedule
                );
            }, 500);
        });
    };

    const handleExcelExport = () => {
        import('../types/exportToExcel').then(({ exportToExcel }) => {
            setTimeout(() => {
                exportToExcel(
                    {
                        principal,
                        rate,
                        tenure,
                        isTenureInMonths,
                        emi,
                        totalInterest,
                        totalPayment,
                    },
                    paymentSchedule
                );
            }, 500);
        });
    };

    return (
        <>
        <SEO
            title="Credit Card EMI Calculator — Convert Purchases to EMI | EMI Calculator India"
            description="Calculate the EMI for converting your credit card outstanding or a big purchase into monthly installments. See interest cost and compare against paying the minimum due."
            pathname="/credit-card"
            structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto p-4 sm:p-8 bg-white shadow-xl rounded-xl space-y-6">
                <div className="relative flex items-start justify-between w-full mb-6">
                    <div className="flex-1">
                        <Breadcrumbs items={breadcrumbItems} />
                        <h1 className="text-lg sm:text-2xl font-light leading-tight">
                            Credit Card EMI Calculator With Table
                        </h1>
                    </div>
                </div>
                <div className="space-y-2 flex flex-col font-light">
                    <label className="text-black ">Loan Amount
                        <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                        <CurrencyInput
                            placeholder="Enter Loan Amount"
                            value={principal}
                            className="w-50 border border-blue-200 p-2 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300 "
                            onChange={setPrincipal} />
                        <span className="px-2 py-1 bg-blue-200 font-light rounded-lg">₹</span>
                    </div>
                    <input
                        type="range"
                        min={10000}
                        max={500000}
                        value={typeof principal === 'number' ? principal : 0}
                        onChange={(e) => setPrincipal(Number(e.target.value))}
                        className="w-full sm:w-3/4 md:w-2/3 lg:w-1/2 accent-sky-600" />
                </div>
                <div className="space-y-2 font-light">
                    <label className="text-black">Loan Rate
                        <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                        <input
                            type="number"
                            value={rate ?? ''}
                            placeholder="Annual Interest Rate (%)"
                            className="w-50 border border-blue-200 p-2 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300 "
                            onChange={(e) => setRate(Number(e.target.value))} />
                        <span className="px-2 py-1 bg-blue-200 font-light rounded-lg">%</span>
                    </div>
                    <input
                        type="range"
                        value={typeof rate === 'number' ? rate : 0}
                        min={1}
                        max={15}
                        className="w-full sm:w-3/4 md:w-2/3 lg:w-1/2 accent-sky-600"
                        onChange={(e) => setRate(Number(e.target.value))} />
                </div>
                <div className="space-y-2 font-light">
                    <label className="text-black">Loan Tenure
                        <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                        <input
                            type="number"
                            value={tenure ?? ''}
                            placeholder={`Tenure (${isTenureInMonths ? 'months' : 'years'})`}
                            className="w-41 border border-blue-200 p-2 rounded-lg text-black focus:ring-1 focus:ring-blue-300 focus:outline-none focus:border-blue-300 "
                            onChange={handleTenureChange} />
                        <div className="flex rounded-lg overflow-hidden">
                            <button
                                className={`px-2 py-1 ${!isTenureInMonths ? 'bg-blue-300 text-white' : 'bg-blue-100 '
                                    }`}
                                onClick={() => handleUnitToggle(false)}>
                                Yr
                            </button>
                            <button
                                className={`px-1 py-1 ${isTenureInMonths ? 'bg-blue-300 text-white' : 'bg-blue-100'
                                    }`}
                                onClick={() => handleUnitToggle(true)}>
                                Mo
                            </button>
                        </div>
                    </div>
                    <input
                        type="range"
                        value={typeof tenure === 'number' ? tenure : 0}
                        min={1}
                        max={isTenureInMonths ? 60 : 5}
                        className="w-full sm:w-3/4 md:w-2/3 lg:w-1/2 accent-sky-600"
                        onChange={handleTenureChange} />
                </div>
                {emi !== null && (
                    <div className="w-full relative">
                        <div className=" w-full bg-white rounded-xl p-6 flex flex-col items-center space-y-4
                                md:w-auto md:items-start md:relative md:mx-auto md:mt-6">
                            <div className="w-full sm:w-44 p-2 bg-blue-50 rounded-lg flex flex-col items-center justify-center text-center">
                                <h3 className="text-black font-light">Monthly EMI</h3>
                                <p className="text-green-700 text-lg font-semibold">{formatCurrency(emi)}</p>
                            </div>
                            <div className="w-full sm:w-44 p-2 bg-blue-50 rounded-lg flex flex-col items-center justify-center text-center">
                                <h3 className="text-black font-light">Principal</h3>
                                <p className="text-green-700 text-lg font-bold">{formatCurrency(principal)}</p>
                            </div>
                            <div className="w-full sm:w-44 p-2 bg-blue-50 rounded-lg flex flex-col items-center justify-center text-center">
                                <h3 className="text-black font-light">Total Interest</h3>
                                <p className="text-green-700 text-lg font-semibold">{formatCurrency(totalInterest)}</p>
                            </div>
                            <div className="w-full sm:w-44 p-2 bg-blue-50 rounded-lg flex flex-col items-center justify-center text-center">
                                <h3 className="text-black font-light">Total Payment :-</h3>
                                <p className="text-green-700 text-lg font-semibold ml-2">{formatCurrency(totalPayment)}</p>
                            </div>
                        </div>
                        <div className="flex justify-center md:justify-start mt-8 relative lg:absolute lg:bottom-4 lg:right-120">
                            <div className="w-full max-w-[95%] sm:max-w-[450px] md:max-w-[550px] lg:max-w-[650px] xl:max-w-[750px] h-auto">
                                <Suspense
                                    fallback={
                                        <div className="h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] bg-gray-100 animate-pulse rounded-lg"></div>
                                    }>
                                    <div className="aspect-[4/3] w-full">
                                        <LoanChart principal={principal} totalInterest={totalInterest} />
                                    </div>
                                </Suspense>
                            </div>
                        </div>
                        <div className="relative flex justify-center md:justify-start lg:absolute lg:bottom-85 lg:right-4">
                            <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md text-center md:text-left">
                                <h2 className="text-2xl font-light border-b-2 border-gray-300 pb-2 mb-3">
                                    Featured Calculators & Articles
                                </h2>
                                <Link
                                    href="/"
                                    className="block text-blue-600 hover:text-blue-800 hover:underline underline-offset-1 font-medium transition duration-200">
                                    → Home Loan EMI Calculator with Table & Pdf Download Option
                                </Link>
                                <Link
                                    href="/pre-payment"
                                    className="block text-blue-600 hover:text-blue-800 hover:underline underline-offset-1 font-medium transition duration-200 mt-3">
                                    → EMI Calculator With prepayments, forceClose, Taxes, GST & Insurance
                                </Link>
                                <Link
                                    href="/comparison"
                                    className="block text-blue-600 hover:text-blue-800 hover:underline underline-offset-1 font-medium transition duration-200 mt-3">
                                    → EMI Calculator With comparsion Of Three Different Types Of Banks Loans & Chart Download Option
                                </Link>
                                <Link
                                    href="/blog/emi-basics"
                                    className="block text-blue-600 hover:text-blue-800 hover:underline underline-offset-1 font-medium transition duration-200 mt-3"
                                >
                                    → EMI calculator Explanation and Working Calculation & Values
                                </Link>
                                <Link
                                    href="/blog/home-loan-tips"
                                    className="block text-blue-600 hover:text-blue-800 hover:underline underline-offset-1 font-medium transition duration-200 mt-3"
                                >
                                    → How to get New Home Loan & Tips For First-Time Buyers
                                </Link>
                                <Link
                                    href="/blog/personal-vs-car-loan"
                                    className="block text-blue-600 hover:text-blue-800 hover:underline underline-offset-1 font-medium transition duration-200 mt-3"
                                >
                                    → Difference Of Personal Loan & Car Loan In India
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            {paymentSchedule.length > 0 && (
                <div className="w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto mt-6 p-4 sm:p-8 bg-white shadow-xl rounded-xl space-y-6">
                    <div className="w-full overflow-x-auto sm:overflow-x-visible">
                        <div className="min-w-[800px] sm:min-w-full  sm:h-96 lg:h-[400px]">
                            <AmortizationChart data={paymentSchedule} isTenureInMonths={isTenureInMonths} principal={principal} />
                        </div>
                    </div>
                </div>
            )}
            {paymentSchedule.length > 0 && (
                <div className="w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto mt-6 p-4 sm:p-8 bg-white shadow-xl rounded-xl space-y-6">
                    <div className="w-full overflow-x-auto">
                        <table className="w-full min-w-[600px] sm:min-w-full text-sm text-center border border-gray-200">
                            <thead className="bg-sky-600 text-white">
                                <tr>
                                    <th className="py-2 px-4">Month</th>
                                    <th className="py-2 px-4">Principal (₹)</th>
                                    <th className="py-2 px-4">Interest (₹)</th>
                                    <th className="py-2 px-4">Total (₹)</th>
                                    <th className="py-2 px-4">Remaining Principal (₹)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paymentSchedule.slice(0, showAllMonths ? paymentSchedule.length : 10).map((row) => (
                                    <tr key={row.month} className="odd:bg-white even:bg-gray-50">
                                        <td className="py-2 px-4">{row.month}</td>
                                        <td>{formatCurrency(row.principal)}</td>
                                        <td>{formatCurrency(row.interest)}</td>
                                        <td>{formatCurrency(row.total)}</td>
                                        <td>{formatCurrency(row.remainingPrincipal)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="text-center">
                            <button
                                className="bg-sky-600 hover:bg-sky-500 text-white px-2 rounded-md transition-colors cursor-pointer"
                                onClick={() => setShowAllMonths(!showAllMonths)}
                                aria-label={showAllMonths ? "Collapse payment schedule" : "Expand payment schedule"}
                            >
                                {showAllMonths ? <FaAngleUp /> : <FaAnglesDown />}
                            </button>
                        </div>
                    </div>
                    <div className="mt-6 flex flex-row justify-center gap-4 w-full px-4 mx-auto">
                        <button
                            className="flex justify-center items-center w-auto px-3 py-2 sm:px-5 sm:py-3 text-xs sm:text-base bg-sky-600 hover:bg-sky-500 text-white rounded-md transition-colors cursor-pointer"
                            onClick={handlePDFExport}>
                            Download PDF <FaRegFilePdf className="ml-1 sm:ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                        <button
                            className="flex justify-center items-center w-auto px-3 py-2 sm:px-5 sm:py-3 text-xs sm:text-base bg-sky-600 hover:bg-sky-500 text-white rounded-md transition-colors cursor-pointer"
                            onClick={handleExcelExport}>
                            Download Excel <FaRegFileExcel className="ml-1 sm:ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                    </div>
                    <div>
                        <h2 className='text-2xl font-light'>What is Credit Card EMI?</h2>
                        <p className='font-light mt-1'><span className="text-red-500 ml-1">*</span>Credit card EMI is a feature that allows you to convert a large purchase into a series of fixed, smaller monthly payments over a set period, typically ranging from three to 24 months.</p>
                        <p className='font-light mt-2'><span className="text-red-500 ml-1">*</span> This breaks down the cost, making it more manageable than paying the full amount at once, and is often accompanied by interest and processing fees.</p>
                        <h2 className='text-2xl font-light mt-5'>How to Get EMI Using Credit Card ?</h2>
                        <p className='font-light'><span className="text-red-500 ml-1">*</span> You can get a credit card EMI loan online by logging into your bank mobile or internet banking portal to convert a recent transaction or a large outstanding amount into installments, or by choosing an EMI option directly during an online purchase.</p>
                        <p className='font-light mt-1'><span className="text-red-500 ml-1">*</span> The primary benefits of a credit card EMI (Equated Monthly Installment) facility are that it makes large purchases affordable without immediate financial strain, allows for better budget management, and can help build a positive credit history when used responsibly.</p>
                        <h2 className='text-2xl font-light mt-5'>Benefits</h2>
                        <p className='font-light ml-10 mt-1'><span className="text-red-500 ml-1">*</span>The EMI option allows you to buy expensive items like electronics, furniture, or appliances right away and pay for them over several months in smaller, manageable installments. This helps you acquire desired products without depleting your savings or an immediate large cash outflow.</p>
                        <p className='font-light ml-10 mt-1'><span className="text-red-500 ml-1">*</span>By spreading the cost, you avoid the stress of a single, large payment, which is especially useful in cases of unexpected expenses or emergencies.</p>
                        <p className='font-light ml-10 mt-1'><span className="text-red-500 ml-1">*</span>Converting a transaction to EMI is usually a simple, instant process done through mobile banking, internet banking, customer care, or directly at the point of sale, with no extra documentation required.</p>
                    </div>
                </div>
            )}
        </div>
        </>
    );
};

export default CreditCardCalculator;
