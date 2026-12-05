import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Loan Prepayment Strategies" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const PrepaymentStrategies = () => {
    return (
        <>
        <SEO
          title="Loan Prepayment Strategies — Save Lakhs in Interest | EMI Calculator India"
          description="A worked example of how a lump-sum prepayment cuts your loan tenure and interest, plus why early prepayments save more and the RBI no-penalty rule."
          pathname="/blog/prepayment-strategies"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl font-bold text-sky-700 mb-6 font-light">
                    Loan Prepayment Strategies
                </h1>

                <p className="text-gray-700 mb-4">
                    Prepayment reduces your outstanding principal directly, which cuts the interest charged
                    on every remaining EMI. Done early in the loan — when interest makes up most of each
                    payment — it saves the most.
                </p>

                <div className="bg-blue-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold text-sky-700 mb-3">Worked Example: ₹5,00,000 Prepayment</h3>
                    <p className="text-gray-700 mb-3">
                        On a ₹40,00,000 loan at 9% for 20 years (EMI ≈ ₹35,988), making a ₹5,00,000 lump-sum
                        prepayment in year 3 — while keeping the EMI the same — has roughly this effect:
                    </p>
                    <ul className="list-disc ml-6 text-gray-700 space-y-1">
                        <li>Loan tenure shortens by approximately <strong>3.5–4 years</strong></li>
                        <li>Total interest saved: roughly <strong>₹9–10 lakh</strong> over the life of the loan</li>
                    </ul>
                    <p className="text-gray-600 text-xs mt-3">
                        Figures are illustrative — use the prepayment calculator below for your exact loan.
                    </p>
                </div>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Reduce Tenure vs Reduce EMI</h3>
                <p className="text-gray-700 mb-4">
                    Most lenders let you choose: keep the EMI the same and finish earlier (reduce tenure), or
                    keep the tenure the same and pay less each month (reduce EMI). <strong>Reducing tenure
                    saves substantially more total interest</strong> — reducing EMI improves monthly cashflow
                    but stretches the loan back out, giving up much of the prepayment&apos;s benefit.
                </p>

                <h3 className="text-2xl font-light text-sky-600 mt-8 mb-3">Useful Strategies</h3>
                <ul className="list-disc ml-6 mb-4 text-gray-700 space-y-1">
                    <li>Use windfalls (bonuses, tax refunds, maturing FDs) for lump-sum prepayments — the earlier in the tenure, the more interest you save.</li>
                    <li>Choose &quot;reduce tenure&quot; over &quot;reduce EMI&quot; whenever your cashflow allows it.</li>
                    <li>Make small, regular extra principal payments (even ₹2,000–₹5,000/month) — the compounding effect adds up over years.</li>
                    <li><strong>Know the rule:</strong> RBI directs banks and major NBFCs not to charge a prepayment penalty on floating-rate loans to individual borrowers — so for most home loans, prepaying costs you nothing extra.</li>
                    <li>Fixed-rate loans often do carry a prepayment penalty (commonly 2%–4% of the prepaid amount) — check before assuming it&apos;s free.</li>
                </ul>

                <div className="bg-sky-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-sky-700 mb-3">Use Our Free EMI Tools</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link href="/pre-payment" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">Prepayment Calculator</h5>
                            <p className="text-gray-600 text-sm">See exact interest and tenure saved for your loan</p>
                        </Link>
                        <Link href="/" className="block bg-white p-4 rounded hover:shadow-md transition-shadow">
                            <h5 className="font-medium text-gray-800 mb-1">EMI Calculator</h5>
                            <p className="text-gray-600 text-sm">Check your current EMI and total interest breakdown</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default PrepaymentStrategies;
