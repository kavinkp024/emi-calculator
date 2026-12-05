import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Loan Eligibility: What Lenders Look For" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const LoanEligibilityCriteria = () => {
    return (
        <>
        <SEO
          title="Loan Eligibility Criteria — CIBIL Score, FOIR & Income Rules | EMI Calculator India"
          description="Understand exactly what lenders check for loan eligibility — CIBIL score bands, the FOIR income-to-EMI ratio, and a worked eligibility calculation."
          pathname="/blog/loan-eligibility-criteria"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl font-bold text-sky-700 mb-6 font-light">
                    Loan Eligibility: What Lenders Look For
                </h1>

                <p className="text-gray-700 mb-4">
                    Eligibility determines both how much you can borrow and at what rate. Lenders assess two
                    things: your <strong>ability</strong> to repay (income, existing EMIs) and your
                    <strong> track record</strong> of repaying on time (credit score).
                </p>

                <div className="bg-blue-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">CIBIL Score Bands</h3>
                    <table className="w-full text-sm text-left border border-gray-200">
                        <thead className="bg-sky-600 text-white">
                            <tr><th className="py-2 px-3">Score</th><th className="py-2 px-3">Rating</th><th className="py-2 px-3">Typical Impact</th></tr>
                        </thead>
                        <tbody className="bg-white">
                            <tr className="border-t"><td className="py-2 px-3">750–900</td><td className="py-2 px-3">Excellent</td><td className="py-2 px-3">Best rates, fastest approval, higher loan amounts</td></tr>
                            <tr className="border-t"><td className="py-2 px-3">650–749</td><td className="py-2 px-3">Fair</td><td className="py-2 px-3">Approved, but at a higher rate or with more scrutiny</td></tr>
                            <tr className="border-t"><td className="py-2 px-3">Below 650</td><td className="py-2 px-3">Needs work</td><td className="py-2 px-3">Likely rejected by banks; NBFCs may lend at a premium</td></tr>
                        </tbody>
                    </table>
                </div>

                <div className="bg-green-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">FOIR: The Ratio That Sets Your Limit</h3>
                    <p className="text-gray-700 mb-3">
                        FOIR (Fixed Obligation to Income Ratio) is the share of your monthly income that can go
                        toward EMIs. Most lenders cap it at <strong>40%–50%</strong> of net monthly income,
                        including the new loan.
                    </p>
                    <p className="text-gray-700 mb-2"><strong>Worked example:</strong> Net monthly income ₹80,000, existing EMI ₹10,000, lender FOIR cap 50%.</p>
                    <ul className="list-disc ml-6 text-gray-700 space-y-1">
                        <li>Maximum total EMI allowed: ₹80,000 × 50% = ₹40,000</li>
                        <li>Already committed: ₹10,000</li>
                        <li>Room for a new EMI: <strong>₹30,000/month</strong></li>
                    </ul>
                </div>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Other Factors</h3>
                <ul className="list-disc ml-6 mb-4 text-gray-700 space-y-1">
                    <li><strong>Employment stability:</strong> longer tenure at your current employer, and salaried vs. self-employed status, both affect risk assessment.</li>
                    <li><strong>Age vs. tenure:</strong> lenders generally want the loan repaid before you turn 60–65 (salaried) or 65–70 (self-employed), which caps your maximum tenure as you get older.</li>
                    <li><strong>Bank vs. NBFC vs. fintech:</strong> banks usually offer the lowest rates but the strictest criteria; NBFCs and fintech lenders are more flexible on documentation but charge more.</li>
                </ul>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">How to Improve Your Eligibility</h3>
                <ol className="list-decimal ml-6 text-gray-700 space-y-1">
                    <li>Pay down or close existing high-EMI loans before applying — this directly raises your FOIR headroom.</li>
                    <li>Formalize additional income sources (bonus, rental income) with documentation.</li>
                    <li>Check your credit report for errors and correct them — a wrongly-reported default can knock 50+ points off your score.</li>
                    <li>Add a co-applicant with steady income to boost combined eligibility.</li>
                </ol>

                <div className="bg-sky-50 p-6 rounded-lg mt-6">
                    <h4 className="text-lg font-semibold text-sky-700 mb-3">Use Our Free EMI Tools</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link href="/" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">EMI Calculator</h5>
                            <p className="text-gray-600 text-sm">Estimate EMI for the amount you&apos;re considering</p>
                        </Link>
                        <Link href="/comparison" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">Loan Comparison</h5>
                            <p className="text-gray-600 text-sm">See how EMI changes as tenure or rate changes</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default LoanEligibilityCriteria;
