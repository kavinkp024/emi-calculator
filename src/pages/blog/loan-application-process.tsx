import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Loan Application Process" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const LoanApplicationProcess = () => {
    return (
        <>
        <SEO
          title="Loan Application Process — Documents, Timeline & Rejection Reasons | EMI Calculator India"
          description="A step-by-step loan application guide with the full document checklist, typical processing timelines, and the most common reasons applications get rejected."
          pathname="/blog/loan-application-process"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl font-bold text-sky-700 mb-6 font-light">
                    Loan Application Process
                </h1>

                <p className="text-gray-700 mb-4">
                    The core process is similar across banks — what varies most is how fast each step moves
                    and how strictly documents are checked.
                </p>

                <div className="bg-blue-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">Step-by-Step, With Typical Timelines</h3>
                    <ol className="list-decimal ml-6 text-gray-700 space-y-2">
                        <li><strong>Check eligibility</strong> against the lender&apos;s income, age, and credit score criteria before applying — a same-day check.</li>
                        <li><strong>Compare offers</strong> across 2–3 lenders on interest rate, processing fee, and prepayment terms — a day or two of research.</li>
                        <li><strong>Prepare documents</strong> (see checklist below) — can take a few days if you need to request bank statements or salary certificates.</li>
                        <li><strong>Submit &amp; verification</strong> — KYC, employment, and credit checks typically take 3–7 working days for salaried applicants, longer for self-employed.</li>
                        <li><strong>Offer letter &amp; disbursal</strong> — once you accept terms, disbursal usually follows within 2–5 working days for personal loans, longer for secured loans requiring property valuation/legal checks.</li>
                    </ol>
                </div>

                <div className="bg-green-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">Document Checklist</h3>
                    <ul className="list-disc ml-6 text-gray-700 space-y-1">
                        <li><strong>KYC:</strong> PAN card, Aadhaar, passport-size photos</li>
                        <li><strong>Address proof:</strong> utility bill, rental agreement, or Aadhaar</li>
                        <li><strong>Income proof (salaried):</strong> last 3 months&apos; payslips, Form 16, 6 months&apos; bank statements</li>
                        <li><strong>Income proof (self-employed):</strong> 2–3 years&apos; ITRs, profit &amp; loss statement, business proof</li>
                        <li><strong>For secured loans</strong> (home/car): property documents or vehicle quotation/invoice</li>
                    </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">Common Rejection Reasons</h3>
                    <ul className="list-disc ml-6 text-gray-700 space-y-1">
                        <li><strong>Low CIBIL score</strong> (typically below 650) — the single biggest cause.</li>
                        <li><strong>High FOIR</strong> — your existing EMIs already use up too much of your income for the lender&apos;s comfort.</li>
                        <li><strong>Income-document mismatch</strong> — declared income doesn&apos;t match bank statements or ITR.</li>
                        <li><strong>Incomplete or inconsistent documents</strong> — mismatched addresses or names across documents.</li>
                        <li><strong>Job instability</strong> — very recent job change or short employment history.</li>
                    </ul>
                </div>

                <div className="bg-sky-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-sky-700 mb-3">Use Our Free EMI Tools</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link href="/" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">EMI Calculator</h5>
                            <p className="text-gray-600 text-sm">Estimate your EMI before you apply</p>
                        </Link>
                        <Link href="/blog/loan-eligibility-criteria" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">Loan Eligibility Guide</h5>
                            <p className="text-gray-600 text-sm">Check CIBIL and FOIR thresholds in detail</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default LoanApplicationProcess;
