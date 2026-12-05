import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Why an Emergency Fund Matters" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const EmergencyFundImportance = () => {
    return (
        <>
        <SEO
          title="Why an Emergency Fund Matters — How Much to Save | EMI Calculator India"
          description="A worked example of how much emergency fund you actually need, a monthly SIP timeline to build it, and why it protects you from high-cost debt."
          pathname="/blog/emergency-fund-importance"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl font-bold text-sky-700 mb-6 font-light">
                    Why an Emergency Fund Matters
                </h1>

                <p className="text-gray-700 mb-4">
                    An emergency fund is the cash buffer that lets you handle a job loss, medical bill, or
                    urgent repair without reaching for a high-interest credit card or personal loan. It&apos;s
                    what stands between a temporary financial shock and years of extra EMI payments.
                </p>

                <div className="bg-blue-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">Worked Example: How Much You Need</h3>
                    <p className="text-gray-700 mb-3">
                        Say your essential monthly expenses (rent, groceries, utilities, existing EMIs,
                        insurance) total ₹40,000.
                    </p>
                    <ul className="list-disc ml-6 text-gray-700 space-y-1">
                        <li>Stable salaried income → target 3–6 months: <strong>₹1,20,000 – ₹2,40,000</strong></li>
                        <li>Freelance / variable income → target 6–12 months: <strong>₹2,40,000 – ₹4,80,000</strong></li>
                    </ul>
                </div>

                <div className="bg-green-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">Building It: A SIP Timeline</h3>
                    <p className="text-gray-700 mb-2">
                        Targeting ₹1,80,000 (4.5 months of expenses) and saving ₹15,000/month gets you there in
                        exactly 12 months. If that&apos;s too aggressive, ₹7,500/month reaches the same target in
                        24 months — the point is to pick a number you&apos;ll actually stick to every month, not
                        the fastest theoretical timeline.
                    </p>
                </div>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Where to Keep It</h3>
                <ul className="list-disc ml-6 mb-4 text-gray-700 space-y-1">
                    <li>A high-yield savings account or liquid mutual fund — both let you withdraw within a day or two.</li>
                    <li>Avoid locking it in fixed deposits with penalty-heavy early withdrawal, or in equity, which can be down exactly when you need the cash.</li>
                </ul>

                <div className="bg-yellow-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">Don&apos;t Raid It to Prepay a Loan</h3>
                    <p className="text-gray-700">
                        Prepaying a loan feels productive, but if it drains your emergency fund, the next
                        surprise expense forces you right back into debt — often at a worse rate than the loan
                        you just paid down. Build the fund first, then use our{" "}
                        <Link href="/pre-payment" className="text-sky-600 hover:underline">Prepayment Calculator</Link>{" "}
                        to plan prepayments from money you can actually spare.
                    </p>
                </div>

                <div className="bg-sky-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-sky-700 mb-3">Use Our Free EMI Tools</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link href="/" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">EMI Calculator</h5>
                            <p className="text-gray-600 text-sm">Know your total monthly EMI commitment first</p>
                        </Link>
                        <Link href="/pre-payment" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">Prepayment Calculator</h5>
                            <p className="text-gray-600 text-sm">Plan prepayments without touching your safety net</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default EmergencyFundImportance;
