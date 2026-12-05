import React from "react";
import Link from "next/link";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Financial Education Articles" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

interface Article {
  title: string;
  description: string;
  learn: string[];
  link: string;
}

const articles: Article[] = [
  {
    title: "Complete Guide to Loans and EMI Management in India 2025",
    description:
      "Comprehensive guide covering all loan types, eligibility criteria, documentation, and smart EMI management strategies.",
    learn: [
      "Types of loans and eligibility criteria",
      "Required documentation and application process",
      "Interest rate comparison and selection",
      "Advanced EMI management strategies",
      "Tax benefits and legal implications",
    ],
    link: "/blog/loan-guide",
  },
  {
    title: "What is EMI? Simple Guide with Examples",
    description:
      "Learn what EMI means, how it is calculated, and why interest reduces over time.",
    learn: [
      "Meaning of EMI",
      "How banks calculate EMI",
      "Difference between principal & interest",
      "Simple EMI example",
    ],
    link: "/blog/emi-basics",
  },
  {
    title: "Complete Guide to Improving Your Credit Score in 2025",
    description:
      "Detailed strategies to improve your CIBIL score with timelines, myths debunked, and monitoring tools.",
    learn: [
      "How credit score is calculated",
      "Fastest ways to increase CIBIL",
      "Credit score myths vs facts",
      "Free monitoring resources",
      "Timeline for score improvement",
    ],
    link: "/blog/improve-credit-score",
  },
  {
    title: "Financial Planning Guide for 2025",
    description:
      "Complete roadmap for financial planning including emergency funds, investments, and age-wise strategies.",
    learn: [
      "Setting clear financial goals",
      "Building emergency funds",
      "Smart loan management strategies",
      "Age-wise financial planning",
      "Tax optimization techniques",
    ],
    link: "/blog/financial-planning",
  },
  {
    title: "Car Loan vs Personal Loan – Which Is Better?",
    description:
      "Compare interest rates, tenures, and EMI rules to choose the right vehicle loan.",
    learn: [
      "Difference between car loan & bike loan",
      "Interest rate comparison",
      "EMI examples",
      "Which one is more affordable",
    ],
    link: "/blog/personal-vs-car-loan",
  },
  {
    title: "Home Loan Tips for First-Time Buyers",
    description:
      "Essential tips and strategies for first-time home buyers to get the best loan terms.",
    learn: [
      "Home loan application process",
      "Interest rate negotiation",
      "Documentation requirements",
      "Tax benefits and savings",
    ],
    link: "/blog/home-loan-tips",
  },
];

export default function FinancialEducationPage() {
  return (
    <>
    <SEO
      title="Financial Education Articles — Loans, Credit & Planning | EMI Calculator India"
      description="Easy-to-understand financial education articles covering EMI, credit score, loan basics, prepayment strategies, and smart borrowing in India."
      pathname="/blog/articles"
      structuredData={[breadcrumbSchema]}
    />
    <div className="bg-purple-100 min-h-screen pb-20 text-gray-900">
    <main className="max-w-6xl mx-auto px-6 py-10">
      <Breadcrumbs items={breadcrumbItems} />
      <h1 className="text-center text-4xl font-bold text-sky-700 mb-6 font-light">
        Financial Education Articles
      </h1>

      <p className="text-center text-gray-700 max-w-2xl mx-auto mb-10">
        Improve your financial knowledge with simple, easy-to-understand
        explanations. These articles help you learn how EMIs work, how interest
        is calculated, and how to make smart financial decisions.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sky-700 font-light">
        {articles.map((a) => (
          <Link
            key={a.link}
            href={a.link}
            className="border p-6 rounded-xl shadow-sm bg-white hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">{a.title}</h3>
            <p className="text-gray-600 mb-3">{a.description}</p>

            <h4 className="font-medium mb-1">What You Will Learn:</h4>
            <ul className="list-disc ml-5 text-gray-600 text-sm">
              {a.learn.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

            <span className="inline-block mt-4 text-blue-600 underline font-medium">
              Read Full Article →
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-14 text-center">
        <h2 className="text-2xl font-semibold">Try Our EMI Calculators</h2>
        <p className="text-gray-700 mb-4">
          Calculate EMIs for home, car, personal, and bike loans instantly.
        </p>

        <Link
          href="/"
          className="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Open EMI Calculator
        </Link>
      </div>
    </main>
    </div>
    </>
  );
}