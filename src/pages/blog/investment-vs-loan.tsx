import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Investment vs Loan Prepayment: Which to Choose?" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const InvestmentVsLoan = () => {
    return (
        <>
        <SEO
          title="Prepay Your Loan or Invest? — Worked Comparison | EMI Calculator India"
          description="Should you prepay a 9% home loan or invest at an expected 12% return? A worked comparison of guaranteed loan savings vs risk-adjusted investment returns."
          pathname="/blog/investment-vs-loan"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl font-bold text-sky-700 mb-6 font-light">
                    Investment vs Loan Prepayment: Which to Choose?
                </h1>

                <p className="text-gray-700 mb-4">
                    When you have spare cash, the choice is between prepaying a loan (a guaranteed return
                    equal to the interest rate) or investing it (an expected, but not guaranteed, return).
                    The math looks simple but the risk difference is the part people usually skip.
                </p>

                <div className="bg-blue-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">Worked Comparison: ₹5,00,000 Windfall</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border border-gray-200">
                            <thead className="bg-sky-600 text-white">
                                <tr><th className="py-2 px-3">Option</th><th className="py-2 px-3">Rate</th><th className="py-2 px-3">Nature of Return</th></tr>
                            </thead>
                            <tbody className="bg-white">
                                <tr className="border-t"><td className="py-2 px-3">Prepay 9% home loan</td><td className="py-2 px-3">9% p.a.</td><td className="py-2 px-3">Guaranteed, tax-free (reduces a known cost)</td></tr>
                                <tr className="border-t"><td className="py-2 px-3">Invest in equity (long-term assumption)</td><td className="py-2 px-3">~12% p.a.</td><td className="py-2 px-3">Expected only — can be negative in any given year</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="text-gray-700 text-sm mt-3">
                        On paper, 12% beats 9%. But the 12% is a long-term average, not a promised outcome —
                        equity markets can be down 20%+ in a single year. The 9% loan-prepayment &quot;return&quot;
                        never varies.
                    </p>
                </div>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Questions That Actually Decide This</h3>
                <ul className="list-disc ml-6 mb-4 text-gray-700 space-y-1">
                    <li><strong>What&apos;s your investment time horizon?</strong> Equity outperforming loan-prepayment odds improve the longer you can stay invested (7+ years).</li>
                    <li><strong>Is the loan interest tax-deductible?</strong> If you&apos;re claiming Section 24(b) on a home loan, your after-tax loan cost is lower than the headline rate — improving the case for investing instead.</li>
                    <li><strong>Do you already have an emergency fund?</strong> Never invest money you might need to prepay an emergency-driven default — an emergency fund comes first, always.</li>
                    <li><strong>What are the prepayment terms?</strong> Floating-rate loans carry no prepayment penalty for individuals, so there&apos;s no cost to changing your mind later.</li>
                </ul>

                <div className="bg-yellow-50 p-6 rounded-lg mb-6">
                    <h4 className="font-semibold text-sky-700 mb-2">A Reasonable Middle Ground</h4>
                    <p className="text-gray-700 text-sm">
                        Many people split the difference: prepay enough to meaningfully cut tenure/interest,
                        and invest the rest. This avoids betting everything on one assumption about future
                        market returns.
                    </p>
                </div>

                <div className="bg-sky-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-sky-700 mb-3">Use Our Free EMI Tools</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link href="/pre-payment" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">Prepayment Calculator</h5>
                            <p className="text-gray-600 text-sm">See your guaranteed interest savings from prepaying</p>
                        </Link>
                        <Link href="/" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">EMI Calculator</h5>
                            <p className="text-gray-600 text-sm">Check your current loan&apos;s effective interest cost</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default InvestmentVsLoan;
