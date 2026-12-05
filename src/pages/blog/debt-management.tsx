import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Smart Debt Management" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const DebtManagement = () => {
    return (
        <>
        <SEO
          title="Smart Debt Management — Prioritize Multiple Loans | EMI Calculator India"
          description="A worked example showing how to prioritize multiple debts, calculate your DTI ratio, and choose between consolidation and paying loans down individually."
          pathname="/blog/debt-management"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl font-bold text-sky-700 mb-6 font-light">
                    Smart Debt Management
                </h1>

                <p className="text-gray-700 mb-4">
                    Managing multiple loans starts with seeing them all in one place. Once you know each
                    balance, rate, and minimum payment, the right strategy usually becomes obvious.
                </p>

                <div className="bg-blue-50 p-6 rounded-lg mb-6 overflow-x-auto">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">Sample Debt List</h3>
                    <table className="w-full text-sm text-left border border-gray-200">
                        <thead className="bg-sky-600 text-white">
                            <tr><th className="py-2 px-3">Debt</th><th className="py-2 px-3">Balance</th><th className="py-2 px-3">Rate</th><th className="py-2 px-3">Min. Payment</th></tr>
                        </thead>
                        <tbody className="bg-white">
                            <tr className="border-t"><td className="py-2 px-3">Credit card</td><td className="py-2 px-3">₹80,000</td><td className="py-2 px-3">40% p.a.</td><td className="py-2 px-3">₹4,000</td></tr>
                            <tr className="border-t"><td className="py-2 px-3">Personal loan</td><td className="py-2 px-3">₹2,00,000</td><td className="py-2 px-3">14% p.a.</td><td className="py-2 px-3">₹8,500</td></tr>
                            <tr className="border-t"><td className="py-2 px-3">Car loan</td><td className="py-2 px-3">₹3,50,000</td><td className="py-2 px-3">9% p.a.</td><td className="py-2 px-3">₹10,200</td></tr>
                        </tbody>
                    </table>
                    <p className="text-gray-700 text-sm mt-3">
                        Here, avalanche order is credit card → personal loan → car loan — attacking the 40%
                        card first saves the most interest overall, even though its balance isn&apos;t the largest.
                    </p>
                </div>

                <div className="bg-green-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">Check Your DTI Ratio First</h3>
                    <p className="text-gray-700 mb-2">
                        Debt-to-Income (DTI) is your total monthly debt payments divided by monthly income. For
                        the debts above (₹4,000 + ₹8,500 + ₹10,200 = ₹22,700/month) against a ₹70,000 income:
                    </p>
                    <p className="text-gray-700"><strong>DTI = ₹22,700 ÷ ₹70,000 = 32%</strong> — generally considered manageable; lenders start getting cautious above ~40%–50%.</p>
                </div>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Building Your Plan</h3>
                <ul className="list-disc ml-6 mb-4 text-gray-700 space-y-1">
                    <li>List every debt with balance, rate, and minimum payment — you can&apos;t prioritize what you haven&apos;t written down.</li>
                    <li><strong>Avalanche:</strong> pay minimums everywhere, put every extra rupee toward the highest-rate debt. Minimizes total interest paid.</li>
                    <li><strong>Snowball:</strong> pay off the smallest balance first for quick psychological wins, even if it&apos;s not the highest rate.</li>
                    <li>Consider consolidation only if the new loan&apos;s effective rate (including fees) genuinely beats your current blended rate.</li>
                    <li>Keep a small emergency buffer running alongside repayment — going to zero savings to pay debt faster often backfires.</li>
                </ul>

                <div className="bg-sky-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-sky-700 mb-3">Use Our Free EMI Tools</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link href="/" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">EMI Calculator</h5>
                            <p className="text-gray-600 text-sm">Model each debt&apos;s payoff timeline separately</p>
                        </Link>
                        <Link href="/comparison" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">Loan Comparison</h5>
                            <p className="text-gray-600 text-sm">Check if a consolidation loan actually saves money</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default DebtManagement;
