import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Fixed vs Floating Interest Rates" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const FixedVsFloatingRates = () => {
    return (
        <>
        <SEO
          title="Fixed vs Floating Interest Rates — Which Saves More? | EMI Calculator India"
          description="Compare fixed and floating home loan interest rates with a worked ₹30 lakh example, see how EMIs change with RBI repo rate moves, and decide which suits you."
          pathname="/blog/fixed-vs-floating-rates"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl font-bold text-sky-700 mb-6 font-light">
                    Fixed vs Floating Interest Rates
                </h1>

                <p className="text-gray-700 mb-4">
                    Every loan comes with a choice: lock in a fixed rate for certainty, or take a floating
                    rate that moves with the market. The right answer depends on how much rate volatility
                    you can absorb and where interest rates are headed.
                </p>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Fixed Rate</h3>
                <p className="text-gray-700 mb-4">
                    A fixed interest rate stays the same for a specified period, or the entire loan tenure,
                    depending on the lender. Your EMI never changes, which makes budgeting simple. In
                    exchange for that certainty, fixed rates are usually priced 0.5%–1.5% higher than the
                    equivalent floating rate at the time you borrow, and most Indian lenders only offer
                    &quot;fixed&quot; for a few years before switching you to floating anyway.
                </p>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Floating Rate</h3>
                <p className="text-gray-700 mb-4">
                    A floating (variable) rate is linked to an external benchmark — for home loans in India,
                    this is almost always the RBI repo rate via the Repo Linked Lending Rate (RLLR). When the
                    RBI changes the repo rate, your lender adjusts your interest rate accordingly, usually at
                    your next reset date. Your EMI (or tenure, depending on the lender&apos;s policy) moves with it.
                </p>

                <div className="bg-blue-50 p-6 rounded-lg mb-6">
                    <h4 className="text-lg font-semibold text-sky-700 mb-3">Worked Example: ₹30,00,000 Loan, 20 Years</h4>
                    <p className="text-gray-700 mb-3">
                        Say you borrow ₹30 lakh for 20 years. A fixed rate might be quoted at 9.5%, while a
                        floating rate starts lower at 8.5%.
                    </p>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border border-gray-200">
                            <thead className="bg-sky-600 text-white">
                                <tr>
                                    <th className="py-2 px-3">Scenario</th>
                                    <th className="py-2 px-3">Rate</th>
                                    <th className="py-2 px-3">EMI</th>
                                    <th className="py-2 px-3">Total Interest</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white">
                                <tr className="border-t">
                                    <td className="py-2 px-3">Fixed @ 9.5%</td>
                                    <td className="py-2 px-3">9.5%</td>
                                    <td className="py-2 px-3">₹27,964</td>
                                    <td className="py-2 px-3">₹37,11,360</td>
                                </tr>
                                <tr className="border-t">
                                    <td className="py-2 px-3">Floating @ 8.5% (stays flat)</td>
                                    <td className="py-2 px-3">8.5%</td>
                                    <td className="py-2 px-3">₹26,035</td>
                                    <td className="py-2 px-3">₹32,48,400</td>
                                </tr>
                                <tr className="border-t">
                                    <td className="py-2 px-3">Floating (rises to 9.5% after 3 yrs)</td>
                                    <td className="py-2 px-3">8.5% → 9.5%</td>
                                    <td className="py-2 px-3">₹26,035 → ~₹28,600</td>
                                    <td className="py-2 px-3">~₹35,50,000</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="text-gray-600 text-xs mt-3">
                        Figures are illustrative and rounded for comparison — use the calculator below for your exact numbers.
                    </p>
                </div>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">How to Choose</h3>
                <ul className="list-disc ml-6 mb-4 text-gray-700 space-y-1">
                    <li>Choose <strong>fixed</strong> if you need predictable EMIs for strict budgeting, or if rates are near a cyclical low and expected to rise.</li>
                    <li>Choose <strong>floating</strong> if you can absorb some EMI variability, believe rates will fall or stay flat, or want the flexibility to prepay without penalty (see below).</li>
                    <li>Floating-rate home loans to individual borrowers cannot carry a prepayment penalty under RBI rules, while fixed-rate loans often can — a real cost difference if you expect to prepay.</li>
                </ul>

                <div className="bg-sky-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-sky-700 mb-3">Use Our Free EMI Tools</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link href="/" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">EMI Calculator</h5>
                            <p className="text-gray-600 text-sm">Model both fixed and floating scenarios side by side</p>
                        </Link>
                        <Link href="/pre-payment" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">Prepayment Calculator</h5>
                            <p className="text-gray-600 text-sm">See how prepayments save more on floating-rate loans</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default FixedVsFloatingRates;
