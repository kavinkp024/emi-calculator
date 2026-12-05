import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Avoid These Common Financial Mistakes" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const FinancialMistakes = () => {
    return (
        <>
        <SEO
          title="5 Common Financial Mistakes That Cost You Lakhs | EMI Calculator India"
          description="Five common personal finance mistakes explained with real numbers — from choosing long loan tenures to skipping insurance — and how to avoid each one."
          pathname="/blog/financial-mistakes"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl font-bold text-sky-700 mb-6 font-light">
                    Avoid These Common Financial Mistakes
                </h1>

                <p className="text-gray-700 mb-4">
                    These five mistakes show up again and again in personal finance — each one is easy to
                    avoid once you see the actual numbers behind it.
                </p>

                <div className="space-y-4 mb-6">
                    <div className="bg-blue-50 p-5 rounded-lg">
                        <h3 className="font-semibold text-sky-700 mb-1">1. Choosing the longest loan tenure to lower EMI</h3>
                        <p className="text-gray-700 text-sm">
                            On a ₹40 lakh home loan at 9%, a 30-year tenure gives an EMI of ~₹32,200, versus
                            ~₹36,000 for 20 years — a ₹3,800/month saving. But the 30-year loan costs roughly
                            ₹35 lakh more in total interest over its life. A lower EMI can be the more
                            expensive choice.
                        </p>
                    </div>
                    <div className="bg-blue-50 p-5 rounded-lg">
                        <h3 className="font-semibold text-sky-700 mb-1">2. Ignoring insurance</h3>
                        <p className="text-gray-700 text-sm">
                            Without health cover, a single hospitalization can force you into high-interest
                            debt to pay the bill — undoing years of savings discipline in one event. A basic
                            family floater policy costs a fraction of what one uncovered claim can cost you.
                        </p>
                    </div>
                    <div className="bg-blue-50 p-5 rounded-lg">
                        <h3 className="font-semibold text-sky-700 mb-1">3. No emergency fund before investing</h3>
                        <p className="text-gray-700 text-sm">
                            Investing before you have 3–6 months of expenses saved means any shock forces you
                            to either sell investments at a bad time or take on high-cost debt. Build the
                            buffer first.
                        </p>
                    </div>
                    <div className="bg-blue-50 p-5 rounded-lg">
                        <h3 className="font-semibold text-sky-700 mb-1">4. Carrying a revolving credit card balance</h3>
                        <p className="text-gray-700 text-sm">
                            At 40% annual interest, a ₹50,000 balance carried for a year costs roughly ₹20,000
                            in interest alone if left unpaid — more than most personal loan rates by 3-4x.
                        </p>
                    </div>
                    <div className="bg-blue-50 p-5 rounded-lg">
                        <h3 className="font-semibold text-sky-700 mb-1">5. Delaying retirement savings</h3>
                        <p className="text-gray-700 text-sm">
                            Starting a ₹5,000/month SIP at age 25 versus 35 (both at an assumed 12% return)
                            roughly doubles the final corpus by retirement — the first 10 years of
                            compounding matter more than the next 20.
                        </p>
                    </div>
                </div>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Simple Next Steps</h3>
                <ol className="list-decimal ml-6 text-gray-700 space-y-1 mb-6">
                    <li>Create a monthly budget and actually track expenses against it for one month.</li>
                    <li>Automate a transfer to your emergency fund on salary day, before you can spend it.</li>
                    <li>Before choosing a loan tenure, compare total interest across two or three options, not just the EMI.</li>
                </ol>

                <div className="bg-sky-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-sky-700 mb-3">Use Our Free EMI Tools</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link href="/" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">EMI Calculator</h5>
                            <p className="text-gray-600 text-sm">Compare total interest across different tenures</p>
                        </Link>
                        <Link href="/pre-payment" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">Prepayment Calculator</h5>
                            <p className="text-gray-600 text-sm">See how much a long tenure really costs you</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default FinancialMistakes;
