import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Managing Credit Card Debt" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const CreditCardDebt = () => {
    return (
        <>
        <SEO
          title="Managing Credit Card Debt — The Minimum-Due Trap Explained | EMI Calculator India"
          description="See exactly how much credit card minimum-due payments cost you with a worked example, plus avalanche vs snowball payoff strategies compared."
          pathname="/blog/credit-card-debt"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl font-bold text-sky-700 mb-6 font-light">
                    Managing Credit Card Debt
                </h1>

                <p className="text-gray-700 mb-4">
                    Credit card debt carries the highest interest rate of any common consumer liability —
                    typically <strong>36%–46% per year (about 3%–4% per month)</strong> in India. Left
                    unmanaged, it compounds fast. The goal is to cut interest cost while protecting your
                    credit score.
                </p>

                <div className="bg-red-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">The Minimum-Due Trap</h3>
                    <p className="text-gray-700 mb-3">
                        Paying only the minimum due (usually 5% of the outstanding) feels manageable, but
                        interest is charged on the <em>full outstanding</em>, not just the unpaid minimum.
                    </p>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border border-gray-200">
                            <thead className="bg-sky-600 text-white">
                                <tr>
                                    <th className="py-2 px-3">Outstanding</th>
                                    <th className="py-2 px-3">Monthly Interest @ 3.5%</th>
                                    <th className="py-2 px-3">Minimum Due (5%)</th>
                                    <th className="py-2 px-3">Actually Reduces Balance By</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white">
                                <tr className="border-t">
                                    <td className="py-2 px-3">₹50,000</td>
                                    <td className="py-2 px-3">₹1,750</td>
                                    <td className="py-2 px-3">₹2,500</td>
                                    <td className="py-2 px-3">₹750</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="text-gray-700 text-sm mt-3">
                        At that pace, clearing ₹50,000 by paying only the minimum takes years and costs more
                        in interest than the original balance — this is why minimum-due payments are
                        considered a trap, not a repayment plan.
                    </p>
                </div>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Avalanche vs Snowball</h3>
                <p className="text-gray-700 mb-3">
                    If you have multiple debts, the order you pay them off in changes how much interest you pay overall:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-sky-700 mb-2">Avalanche (lowest total interest)</h4>
                        <p className="text-gray-700 text-sm">Pay minimums on everything, throw all extra money at the <strong>highest interest rate</strong> debt first. Mathematically optimal.</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-sky-700 mb-2">Snowball (fastest motivation)</h4>
                        <p className="text-gray-700 text-sm">Pay off the <strong>smallest balance</strong> first regardless of rate, for quick wins that keep you motivated to continue.</p>
                    </div>
                </div>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Practical Steps</h3>
                <ul className="list-disc ml-6 mb-4 text-gray-700 space-y-1">
                    <li>Pay the full statement balance whenever possible — this is the only way to avoid interest entirely.</li>
                    <li>If you can&apos;t pay in full, pay as much above the minimum as you can afford.</li>
                    <li>Avoid ATM cash withdrawals on credit cards — interest usually starts accruing immediately, with no interest-free period.</li>
                    <li>A balance transfer or low-interest personal loan (often 10%–18% p.a.) can cut your effective rate dramatically, but check the transfer/processing fee first.</li>
                </ul>

                <div className="bg-sky-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-sky-700 mb-3">Use Our Free EMI Tools</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link href="/credit-card" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">Credit Card EMI Calculator</h5>
                            <p className="text-gray-600 text-sm">Convert your outstanding into a fixed, faster payoff plan</p>
                        </Link>
                        <Link href="/" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">EMI Calculator</h5>
                            <p className="text-gray-600 text-sm">Compare a personal loan&apos;s EMI against your card interest</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default CreditCardDebt;
