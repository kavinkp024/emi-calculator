import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Complete Guide to Loans and EMI Management in India 2025" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const ComprehensiveLoanGuide = () => {
  return (
    <>
    <SEO
      title="Complete Loan & EMI Guide for India 2025 | EMI Calculator India"
      description="A comprehensive guide to loan types, eligibility, documentation, interest rates, tax benefits, and EMI management strategies in India."
      pathname="/blog/loan-guide"
      structuredData={[breadcrumbSchema]}
    />
    <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
      <div className="max-w-4xl mx-auto px-6 py-12 font-light">
        <Breadcrumbs items={breadcrumbItems} />
        <h1 className="text-4xl font-bold text-sky-700 mb-6">
          Complete Guide to Loans and EMI Management in India 2025
        </h1>
        
        <div className="bg-blue-50 p-6 rounded-lg mb-8">
          <h2 className="text-2xl font-semibold text-sky-700 mb-4">Table of Contents</h2>
          <ul className="space-y-2 text-blue-600">
            <li><a href="#types-of-loans" className="hover:underline">Types of Loans in India</a></li>
            <li><a href="#eligibility-criteria" className="hover:underline">Loan Eligibility Criteria</a></li>
            <li><a href="#documentation" className="hover:underline">Required Documentation</a></li>
            <li><a href="#interest-rates" className="hover:underline">Understanding Interest Rates</a></li>
            <li><a href="#emi-management" className="hover:underline">EMI Management Strategies</a></li>
            <li><a href="#tax-benefits" className="hover:underline">Tax Benefits and Implications</a></li>
            <li><a href="#tips-and-tricks" className="hover:underline">Expert Tips for Loan Approval</a></li>
          </ul>
        </div>

        <section id="types-of-loans" className="mb-10">
          <h2 className="text-3xl font-light text-sky-600 mb-6">Types of Loans in India</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Secured Loans</h3>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Home Loans:</strong> 6.5% - 9.5% interest, up to 30 years tenure</li>
                <li><strong>Car Loans:</strong> 7% - 12% interest, up to 7 years tenure</li>
                <li><strong>Gold Loans:</strong> 8% - 15% interest, up to 3 years tenure</li>
                <li><strong>Property Loans:</strong> 8% - 11% interest, up to 20 years tenure</li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Unsecured Loans</h3>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Personal Loans:</strong> 10% - 24% interest, up to 5 years tenure</li>
                <li><strong>Credit Card Loans:</strong> 12% - 48% interest, revolving credit</li>
                <li><strong>Business Loans:</strong> 12% - 30% interest, varies by business</li>
                <li><strong>Education Loans:</strong> 8.5% - 15% interest, up to 15 years</li>
              </ul>
            </div>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg mb-6">
            <h3 className="text-lg font-semibold text-yellow-700 mb-3">Quick Comparison: Secured vs Unsecured Loans</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-yellow-100">
                    <th className="p-2 text-left">Aspect</th>
                    <th className="p-2 text-left">Secured Loans</th>
                    <th className="p-2 text-left">Unsecured Loans</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2 font-medium">Interest Rates</td>
                    <td className="p-2">Lower (6.5% - 12%)</td>
                    <td className="p-2">Higher (10% - 48%)</td>
                  </tr>
                  <tr className="bg-yellow-50">
                    <td className="p-2 font-medium">Processing Time</td>
                    <td className="p-2">Longer (15-30 days)</td>
                    <td className="p-2">Faster (1-7 days)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-medium">Loan Amount</td>
                    <td className="p-2">Higher (up to 90% of asset value)</td>
                    <td className="p-2">Lower (based on income)</td>
                  </tr>
                  <tr className="bg-yellow-50">
                    <td className="p-2 font-medium">Documentation</td>
                    <td className="p-2">Extensive</td>
                    <td className="p-2">Minimal</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="eligibility-criteria" className="mb-10">
          <h2 className="text-3xl font-light text-sky-600 mb-6">Loan Eligibility Criteria</h2>
          
          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">General Eligibility Requirements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Age Criteria</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Minimum age: 21-25 years</li>
                    <li>• Maximum age: 58-65 years</li>
                    <li>• Varies by loan type and lender</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Income Requirements</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Salaried: ₹15,000 - ₹25,000/month minimum</li>
                    <li>• Self-employed: ₹2-3 lakhs annual income</li>
                    <li>• Stable income source for 2+ years</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-sky-700 mb-4">Credit Score Requirements</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white rounded">
                  <span className="font-medium">750 - 900 (Excellent)</span>
                  <span className="text-green-600">Best rates, instant approval</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded">
                  <span className="font-medium">700 - 749 (Good)</span>
                  <span className="text-blue-600">Good rates, quick approval</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded">
                  <span className="font-medium">650 - 699 (Fair)</span>
                  <span className="text-orange-600">Higher rates, additional checks</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded">
                  <span className="font-medium">Below 650 (Poor)</span>
                  <span className="text-red-600">Difficult approval, very high rates</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="documentation" className="mb-10">
          <h2 className="text-3xl font-light text-sky-600 mb-6">Required Documentation</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-green-700 mb-3">Identity Documents</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Aadhaar Card</li>
                <li>• PAN Card (mandatory)</li>
                <li>• Passport</li>
                <li>• Voter ID Card</li>
                <li>• Driving License</li>
              </ul>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-700 mb-3">Income Documents</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Salary slips (3-6 months)</li>
                <li>• Bank statements (6-12 months)</li>
                <li>• ITR (2-3 years)</li>
                <li>• Form 16 (for salaried)</li>
                <li>• Audited financials (self-employed)</li>
              </ul>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-700 mb-3">Address Proof</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Utility bills</li>
                <li>• Rent agreement</li>
                <li>• Aadhaar Card</li>
                <li>• Property documents</li>
                <li>• Bank statements</li>
              </ul>
            </div>
          </div>

          <div className="bg-red-50 p-6 rounded-lg mt-6">
            <h3 className="text-lg font-semibold text-red-700 mb-3">⚠️ Common Documentation Mistakes to Avoid</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Providing outdated documents (older than 3 months)</li>
              <li>• Inconsistent information across documents</li>
              <li>• Poor quality photocopies or scanned documents</li>
              <li>• Missing signatures or incomplete forms</li>
              <li>• Not providing self-attested copies</li>
            </ul>
          </div>
        </section>

        <section id="interest-rates" className="mb-10">
          <h2 className="text-3xl font-light text-sky-600 mb-6">Understanding Interest Rates</h2>
          
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Fixed vs Floating Interest Rates</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-medium text-blue-700 mb-2">Fixed Interest Rate</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>✓ Predictable EMI throughout tenure</li>
                    <li>✓ Protection from rate hikes</li>
                    <li>✓ Better for budgeting</li>
                    <li>✗ No benefit if rates fall</li>
                    <li>✗ Typically higher initial rates</li>
                  </ul>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-medium text-green-700 mb-2">Floating Interest Rate</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>✓ Lower initial rates</li>
                    <li>✓ Benefit from rate cuts</li>
                    <li>✓ More popular option</li>
                    <li>✗ EMI can increase</li>
                    <li>✗ Difficult to plan long-term</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-700 mb-4">Factors Affecting Interest Rates</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Personal Factors</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Credit score (most important)</li>
                    <li>• Income stability and amount</li>
                    <li>• Employment type and history</li>
                    <li>• Existing debt obligations</li>
                    <li>• Relationship with lender</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Market Factors</h4>
                  <ul className="text-sm space-y-1">
                    <li>• RBI repo rate changes</li>
                    <li>{`• Bank's cost of funds`}</li>
                    <li>• Competition among lenders</li>
                    <li>• Economic conditions</li>
                    <li>• Government policies</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="emi-management" className="mb-10">
          <h2 className="text-3xl font-light text-sky-600 mb-6">EMI Management Strategies</h2>
          
          <div className="space-y-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-700 mb-4">Smart EMI Planning Rules</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-800 mb-3">The 40% Rule</h4>
                  <p className="text-gray-700 text-sm mb-2">Keep total EMIs under 40% of your monthly income to maintain financial flexibility.</p>
                  <div className="bg-white p-3 rounded">
                    <strong>Example:</strong> If monthly income is ₹1,00,000, total EMIs should not exceed ₹40,000
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 mb-3">Emergency Fund First</h4>
                  <p className="text-gray-700 text-sm mb-2">Maintain 6-12 months of EMI payments as emergency fund before taking new loans.</p>
                  <div className="bg-white p-3 rounded">
                    <strong>Calculation:</strong> EMI × 6-12 months + living expenses
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-700 mb-4">Prepayment Strategies</h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Partial Prepayment Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h5 className="font-medium text-blue-700">Reduce EMI</h5>
                      <p className="text-gray-600">Keep same tenure, lower monthly burden</p>
                      <span className="text-green-600">✓ Better cash flow</span>
                    </div>
                    <div>
                      <h5 className="font-medium text-blue-700">Reduce Tenure</h5>
                      <p className="text-gray-600">Keep same EMI, finish loan early</p>
                      <span className="text-green-600">✓ Save more interest</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Best Times for Prepayment</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Early years of loan (higher interest component)</li>
                    <li>• When you receive bonus or windfall</li>
                    <li>• Before interest rate increases</li>
                    <li>• When you have surplus funds earning lower returns</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="tax-benefits" className="mb-10">
          <h2 className="text-3xl font-light text-sky-600 mb-6">Tax Benefits and Implications</h2>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Home Loan Tax Benefits</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-3 text-left">Section</th>
                    <th className="border p-3 text-left">Deduction For</th>
                    <th className="border p-3 text-left">Maximum Limit</th>
                    <th className="border p-3 text-left">Conditions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-3 font-medium">80C</td>
                    <td className="border p-3">Principal repayment</td>
                    <td className="border p-3">₹1.5 lakhs</td>
                    <td className="border p-3">Self-occupied property</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-medium">24(b)</td>
                    <td className="border p-3">Interest payment</td>
                    <td className="border p-3">₹2 lakhs</td>
                    <td className="border p-3">Self-occupied property</td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-medium">80EEA</td>
                    <td className="border p-3">Additional interest</td>
                    <td className="border p-3">₹1.5 lakhs</td>
                    <td className="border p-3">First-time buyer, property value ≤ ₹45 lakhs</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg mt-6">
            <h3 className="text-lg font-semibold text-yellow-700 mb-3">Tax Planning Tips</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Claim both principal and interest deductions simultaneously</li>
              <li>• Keep all loan-related documents for tax filing</li>
              <li>• Consider timing of home purchase for maximum tax benefits</li>
              <li>• Understand that rental income is taxable if property is let out</li>
              <li>• Joint ownership can multiply tax benefits (if both earn taxable income)</li>
            </ul>
          </div>
        </section>

        <section id="tips-and-tricks" className="mb-10">
          <h2 className="text-3xl font-light text-sky-600 mb-6">Expert Tips for Loan Approval</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-green-700 mb-3">Before Applying</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>✓ Check and improve your credit score</li>
                  <li>✓ Research and compare multiple lenders</li>
                  <li>✓ Calculate affordable EMI using our calculator</li>
                  <li>✓ Gather all required documents</li>
                  <li>✓ Pay off small debts and credit card dues</li>
                  <li>✓ Avoid multiple loan applications simultaneously</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-700 mb-3">During Application</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>✓ Be honest about income and expenses</li>
                  <li>✓ Provide complete and accurate information</li>
                  <li>✓ Consider a co-applicant for better eligibility</li>
                  <li>✓ Negotiate interest rates and processing fees</li>
                  <li>✓ Read all terms and conditions carefully</li>
                  <li>✓ Ask about prepayment charges</li>
                </ul>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-orange-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-orange-700 mb-3">Red Flags to Avoid</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>✗ Lenders asking for upfront fees</li>
                  <li>✗ Guaranteed approval without documentation</li>
                  <li>✗ Interest rates significantly below market</li>
                  <li>✗ Pressure tactics or urgent decision demands</li>
                  <li>✗ Unlicensed or unregulated lenders</li>
                  <li>✗ Hidden charges in fine print</li>
                </ul>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-purple-700 mb-3">Post-Approval Tips</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>✓ Set up auto-pay to avoid missed EMIs</li>
                  <li>✓ Monitor credit score regularly</li>
                  <li>✓ Consider prepayments when possible</li>
                  <li>✓ Keep loan documents safe and accessible</li>
                  <li>✓ Review loan statements periodically</li>
                  <li>✓ Explore refinancing options if rates drop</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-sky-50 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold text-sky-700 mb-4">Ready to Calculate Your EMI?</h2>
          <p className="text-gray-700 mb-4">
            Use our advanced EMI calculator to plan your loan with precision. Get detailed payment schedules, 
            compare different scenarios, and make informed financial decisions.
          </p>
          <div className="space-x-4">
            <Link href="/" className="bg-sky-600 text-white px-6 py-2 rounded-lg hover:bg-sky-700 inline-block">
              EMI Calculator
            </Link>
            <Link href="/pre-payment" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 inline-block">
              Prepayment Calculator
            </Link>
            <Link href="/comparison" className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 inline-block">
              Loan Comparison
            </Link>
          </div>
        </div>

        <div className="text-center mt-10">
          <Link
            href="/blog/articles"
            className="text-sky-700 font-medium hover:underline hover:text-sky-900"
          >
            ← Back to All Articles
          </Link>
        </div>
      </div>
    </div>
    </>
  );
};

export default ComprehensiveLoanGuide;