import React from "react";
import Link from "next/link";
import {
  FaBalanceScale,
  FaExclamationTriangle,
  FaHome,
  FaUniversity,
  FaEnvelope,
  FaBook,
  FaCreditCard,
  FaQuestion,
  FaMoneyBillWave,
} from "react-icons/fa";
import { GiTakeMyMoney } from "react-icons/gi";
import { FcAbout, FcPlanner, FcPrivacy } from "react-icons/fc";
import { IoReceiptOutline, IoCarSportSharp } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-blue-50 via-sky-100 to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 text-gray-800 dark:text-gray-300 border-t border-gray-300 dark:border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* About */}
        <div>
          <h2 className="text-xl font-semibold text-sky-700 dark:text-sky-400 mb-3">
            EMI Calculator India
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            Plan your finances smarter! Our EMI calculator helps you quickly
            estimate monthly payments, total interest, and repayment schedules
            for all types of loans in India.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-sky-700 dark:text-sky-400 mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaHome /> Home</Link></li>
            <li><Link href="/comparison" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaBalanceScale /> Loan Comparison</Link></li>
            <li><Link href="/pre-payment" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><GiTakeMyMoney /> Prepayment Calculator</Link></li>
            <li><Link href="/credit-card" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaCreditCard /> Credit Card EMI</Link></li>
            <li><Link href="/faq" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaQuestion /> FAQs</Link></li>
            <li><Link href="/contact" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaEnvelope /> Contact</Link></li>
            <li><Link href="/blog/privacy-policy" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FcPrivacy /> Privacy Policy</Link></li>
            <li><Link href="/blog/terms-conditions" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><IoReceiptOutline /> Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Learning Center (UPDATED) */}
        <div>
          <h3 className="text-lg font-semibold text-sky-700 dark:text-sky-400 mb-3">
            Learning Center
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/blog/emi-basics" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaBook /> EMI Basics</Link></li>
            <li><Link href="/blog/home-loan-tips" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaHome /> Home Loan Tips</Link></li>
            <li><Link href="/blog/personal-vs-car-loan" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><IoCarSportSharp /> Personal vs Car Loan</Link></li>
            <li><Link href="/blog/improve-credit-score" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaCreditCard /> Improve Credit Score</Link></li>
            <li><Link href="/blog/financial-planning" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FcPlanner /> Financial Planning</Link></li>

            {/* 🔹 New content */}
            <li><Link href="/blog/tax-benefits-loans" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaMoneyBillWave /> Tax Benefits on Loans</Link></li>
            <li><Link href="/blog/loan-eligibility-criteria" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaUniversity /> Loan Eligibility Criteria</Link></li>
            <li><Link href="/blog/prepayment-strategies" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><GiTakeMyMoney /> Prepayment Strategies</Link></li>
            <li><Link href="/blog/fixed-vs-floating-rates" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaBalanceScale /> Fixed vs Floating Rates</Link></li>
            <li><Link href="/blog/top-10-banks-loans" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaUniversity /> Top 10 Banks for Loans</Link></li>
            <li><Link href="/blog/loan-application-process" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaBook /> Loan Application Process</Link></li>
            <li><Link href="/blog/debt-management" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaMoneyBillWave /> Debt Management</Link></li>
            <li><Link href="/blog/emergency-fund-importance" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaExclamationTriangle /> Emergency Fund</Link></li>
            <li><Link href="/blog/credit-card-debt" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaCreditCard /> Credit Card Debt</Link></li>
            <li><Link href="/blog/investment-vs-loan" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaBalanceScale /> Investment vs Loan</Link></li>
            <li><Link href="/blog/financial-mistakes" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FaExclamationTriangle /> Financial Mistakes</Link></li>

            <li><Link href="/blog/about" className="hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-2"><FcAbout /> About Us</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-sky-700 dark:text-sky-400 mb-3">
            Support
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            Need help? <Link href="/contact" className="text-sky-600 dark:text-sky-400 hover:underline">Contact our support team</Link> for questions about EMI calculations or financial planning.
          </p>
        </div>
      </div>

      <div className="border-t border-gray-300 dark:border-white/10"></div>

      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-400">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="font-medium text-sky-700 dark:text-sky-400">EMI Calculator India</span>.
          All rights reserved.
        </p>
        <p className="mt-3 sm:mt-0">
          Made with in <span className="font-semibold text-red-600">India</span>
          <span className="mx-1">❤️</span>
          <a
            href="mailto:support@innoview.io"
            className="text-sky-600 dark:text-sky-400 hover:underline"
          >
            Innoview Team
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
