import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Tax Benefits on Loans in India" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const TaxBenefitsLoans = () => {
    return (
        <>
        <SEO
          title="Tax Benefits on Loans in India — Sections 80C, 24(b), 80E | EMI Calculator India"
          description="A worked example of how much tax you save on home and education loan interest under Sections 80C, 24(b), and 80E — and why the new tax regime changes the math."
          pathname="/blog/tax-benefits-loans"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl font-bold text-sky-700 mb-6 font-light">
                    Tax Benefits on Loans in India
                </h1>

                <p className="text-gray-700 mb-4">
                    Certain loans reduce your taxable income when the borrowed money is used for specified
                    purposes. The savings can be substantial — but only under the <strong>old tax regime</strong>.
                    Always confirm current limits with a tax advisor, as rules are revised in the Union Budget.
                </p>

                <div className="bg-blue-50 p-6 rounded-lg mb-6 overflow-x-auto">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">Deduction Limits by Loan Type</h3>
                    <table className="w-full text-sm text-left border border-gray-200">
                        <thead className="bg-sky-600 text-white">
                            <tr>
                                <th className="py-2 px-3">Loan Type</th>
                                <th className="py-2 px-3">Section</th>
                                <th className="py-2 px-3">Max Deduction</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white">
                            <tr className="border-t"><td className="py-2 px-3">Home loan — principal</td><td className="py-2 px-3">80C</td><td className="py-2 px-3">₹1.5 lakh/yr (combined with other 80C investments)</td></tr>
                            <tr className="border-t"><td className="py-2 px-3">Home loan — interest (self-occupied)</td><td className="py-2 px-3">24(b)</td><td className="py-2 px-3">₹2 lakh/yr</td></tr>
                            <tr className="border-t"><td className="py-2 px-3">Home loan — interest (let-out property)</td><td className="py-2 px-3">24(b)</td><td className="py-2 px-3">No upper cap, but loss set-off against other income capped at ₹2 lakh/yr</td></tr>
                            <tr className="border-t"><td className="py-2 px-3">First-time affordable housing (interest)</td><td className="py-2 px-3">80EEA*</td><td className="py-2 px-3">Additional ₹1.5 lakh/yr, conditions apply</td></tr>
                            <tr className="border-t"><td className="py-2 px-3">Education loan — interest</td><td className="py-2 px-3">80E</td><td className="py-2 px-3">No upper limit, for up to 8 years</td></tr>
                        </tbody>
                    </table>
                    <p className="text-gray-600 text-xs mt-3">
                        *80EEA eligibility depends on property value, loan sanction date, and whether you own another
                        property — check current applicability before assuming it applies to you.
                    </p>
                </div>

                <div className="bg-green-50 p-6 rounded-lg mb-6">
                    <h4 className="text-lg font-semibold text-sky-700 mb-3">Worked Example</h4>
                    <p className="text-gray-700 mb-2">
                        You&apos;re in the 30% tax slab and pay ₹1.5 lakh in home loan principal and ₹2 lakh in interest
                        this year — both at their maximum deductible limits under the old regime.
                    </p>
                    <ul className="list-disc ml-6 text-gray-700 space-y-1">
                        <li>80C deduction: ₹1,50,000 × 30% = <strong>₹45,000 saved</strong></li>
                        <li>24(b) deduction: ₹2,00,000 × 30% = <strong>₹60,000 saved</strong></li>
                        <li>Total tax saved this year: <strong>₹1,05,000</strong> (plus applicable cess)</li>
                    </ul>
                </div>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Old Regime vs New Regime</h3>
                <p className="text-gray-700 mb-4">
                    The new tax regime (the default since FY 2023-24) offers lower slab rates but removes most
                    deductions — including 80C and 24(b) on a self-occupied home loan. If your loan-related
                    deductions are large, the old regime with these benefits may still work out cheaper overall.
                    Run the numbers both ways before choosing a regime; this is exactly the kind of decision
                    worth spending 15 minutes on rather than defaulting.
                </p>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Education &amp; Other Loans</h3>
                <p className="text-gray-700 mb-4">
                    Education loan interest under Section 80E has no upper limit and is available regardless of
                    regime in some interpretations — confirm current treatment with your tax advisor. Personal
                    loans generally carry no direct tax benefit unless the funds are demonstrably used for
                    business or a specified investment, in which case the interest may become a deductible
                    business expense.
                </p>

                <div className="bg-sky-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-sky-700 mb-3">Use Our Free EMI Tools</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link href="/" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">EMI Calculator</h5>
                            <p className="text-gray-600 text-sm">See your annual interest paid, the figure 24(b) is based on</p>
                        </Link>
                        <Link href="/pre-payment" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">Prepayment Calculator</h5>
                            <p className="text-gray-600 text-sm">Check how prepaying changes your yearly interest deduction</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default TaxBenefitsLoans;
