import Head from "next/head";
import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export default function NotFound() {
  return (
    <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 dark:from-gray-950 dark:to-gray-900 min-h-screen pb-20 text-gray-900 dark:text-gray-100`}>
      <Head>
        <title>Page Not Found | EMI Calculator India</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <p className="text-sky-600 dark:text-sky-400 font-semibold text-lg">404</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-gray-100 mt-2 mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-10 max-w-xl mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Head back home,
          or jump straight into one of our free calculators below.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center min-h-[48px] px-6 bg-sky-600 hover:bg-sky-500 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
        >
          Back to EMI Calculator
        </Link>

        <div className="bg-sky-50 dark:bg-sky-500/10 p-6 rounded-lg mt-12 text-left">
          <h2 className="text-lg font-semibold text-sky-700 dark:text-sky-300 mb-3">Use Our Free EMI Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/" className="block bg-white dark:bg-white/5 p-4 rounded hover:shadow-md transition-shadow">
              <h3 className="font-medium text-gray-800 dark:text-gray-100 mb-1">EMI Calculator</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Calculate EMI for home, car, and personal loans</p>
            </Link>

            <Link href="/pre-payment" className="block bg-white dark:bg-white/5 p-4 rounded hover:shadow-md transition-shadow">
              <h3 className="font-medium text-gray-800 dark:text-gray-100 mb-1">Prepayment Calculator</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">See how prepayments can save interest</p>
            </Link>

            <Link href="/comparison" className="block bg-white dark:bg-white/5 p-4 rounded hover:shadow-md transition-shadow">
              <h3 className="font-medium text-gray-800 dark:text-gray-100 mb-1">Loan Comparison</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Compare different loan options side-by-side</p>
            </Link>

            <Link href="/credit-card" className="block bg-white dark:bg-white/5 p-4 rounded hover:shadow-md transition-shadow">
              <h3 className="font-medium text-gray-800 dark:text-gray-100 mb-1">Credit Card EMI</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Calculate credit card EMI costs</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
