"use client";
import { Inter } from "next/font/google";
import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import SEO from '../components/SEO';

const inter = Inter({ subsets: ['latin'], display: 'swap' });
const faqs = [
  {
    question: "What is an EMI?",
    answer:
      "EMI stands for Equated Monthly Instalment. It is the fixed payment you make every month to repay your loan. Each EMI includes both the interest and a portion of the principal loan amount.",
  },
  {
    question: "How is EMI calculated?",
    answer:
      "The EMI is calculated using the formula: EMI = [P × R × (1 + R)^N] / [(1 + R)^N – 1], where P is the loan amount (principal), R is the monthly interest rate (annual interest rate divided by 12 × 100), and N is the loan tenure in months.",
  },
  {
    question: "Can I reduce my EMI?",
    answer:
      "Yes! You can reduce your EMI by making part prepayments, negotiating a lower interest rate with your bank, or extending the loan tenure. However, longer tenure increases total interest cost.",
  },
  {
    question: "What happens if I miss an EMI payment?",
    answer:
      "Missing an EMI can lead to late payment charges and negatively impact your credit score. If you miss multiple EMIs, lenders may classify your loan as default and take recovery actions.",
  },
  {
    question: "What are the benefits of using an EMI calculator?",
    answer:
      "An EMI calculator helps you estimate your monthly outgo, understand interest costs, compare different loans, and plan your budget better — all before applying for a loan.",
  },
  {
    question: "Can I use this calculator for any type of loan?",
    answer:
      "Yes! You can use this calculator for home loans, personal loans, car loans, education loans, and even credit card EMIs. Simply enter your amount, rate, and tenure.",
  },
  {
    question: "Is the EMI amount the same throughout the loan period?",
    answer:
      "For fixed-rate loans, EMI remains constant throughout the tenure. For floating-rate loans, EMI can change depending on the changes in interest rates by the lender or RBI.",
  },
  {
    question: "Does prepayment affect my EMI?",
    answer:
      "Yes. Making a prepayment reduces your outstanding principal, which can lower your EMI or shorten your loan tenure, depending on your choice and lender policy.",
  },
];

const faqPageSchema = {
  "@type": "FAQPage",
  "mainEntity": faqs.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer,
    },
  })),
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
    <SEO
      title="EMI Calculator FAQs — Common Questions Answered | EMI Calculator India"
      description="Answers to common EMI questions: how EMI is calculated, reducing your EMI, missed payments, prepayment impact, and fixed vs floating rate loans."
      pathname="/faq"
      structuredData={[faqPageSchema]}
    />
    <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
      <section className="bg-white shadow-xl rounded-xl p-6 sm:p-10 max-w-6xl mx-auto">
        <h1 className="text-lg sm:text-2xl font-light leading-tight mb-6">
          Frequently Asked Questions About EMI
        </h1>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden transition-all"
            >
              <button
                className="w-full flex justify-between items-center p-4 sm:p-5 text-left focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="text-base sm:text-lg font-medium text-gray-800">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <FaChevronUp className="text-sky-600" />
                ) : (
                  <FaChevronDown className="text-sky-600" />
                )}
              </button>
              <div
                className={`px-4 sm:px-6 pb-4 text-sm text-gray-700 leading-relaxed transition-all duration-300 ${openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  } overflow-hidden`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
    </>
  );
};

export default FAQSection;