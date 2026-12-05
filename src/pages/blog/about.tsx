import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "About QuickEMI.in" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const About = () => {

    return (
        <>
        <SEO
          title="About Us | EMI Calculator India"
          description="Learn about EMI Calculator India (QuickEMI) — free, browser-based loan calculators built to help you plan EMIs without login or data collection."
          pathname="/blog/about"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl font-bold text-sky-700 mb-6 font-light">
                    About QuickEMI.in
                </h1>
                <p className="text-gray-700 mb-4">
                    QuickEMI.in is designed to simplify loan understanding for everyone. Whether you&apos;re a first-time borrower, a seasoned investor, or someone looking to refinance existing loans, our platform provides the tools and knowledge you need to make confident financial decisions.
                </p>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Our Mission</h2>
                <p className="text-gray-700 mb-4">
                    Our mission is to democratize financial literacy by providing free, accurate, and user-friendly tools that help individuals understand and manage their loans effectively. We believe that informed borrowers make better financial choices, leading to improved financial health and stability.
                </p>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">What We Offer</h2>
                <p className="text-gray-700 mb-4">
                    We provide comprehensive financial tools and educational resources: <br />
                    <Link
                        href="/"
                        className="block text-blue-600 hover:text-blue-800 hover:underline underline-offset-1 font-medium transition duration-200">
                        → Accurate EMI Calculators for Home, Personal, and Car Loans
                    </Link>
                    <Link
                        href="/pre-payment"
                        className="block text-blue-600 hover:text-blue-800 hover:underline underline-offset-1 font-medium transition duration-200 mt-3">
                        → Prepayment Calculators to Help You Save on Interest
                    </Link>
                    <Link
                        href="/comparison"
                        className="block text-blue-600 hover:text-blue-800 hover:underline underline-offset-1 font-medium transition duration-200 mt-3">
                        → Loan Comparison Tools to Find the Best Deals
                    </Link>
                    <Link
                        href="/credit-card"
                        className="block text-blue-600 hover:text-blue-800 hover:underline underline-offset-1 font-medium transition duration-200 mt-3">
                        → Credit Card EMI Calculators
                    </Link>
                    <Link
                        href="/blog/articles"
                        className="block text-blue-600 hover:text-blue-800 hover:underline underline-offset-1 font-medium transition duration-200 mt-3">
                        → Educational Articles on Financial Planning and Loan Management
                    </Link>
                </p>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Why Choose QuickEMI.in?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-sky-700 mb-2">Free & Accessible</h3>
                        <p className="text-gray-600 text-sm">All our tools are completely free to use, with no hidden fees or premium features. Access them anytime, anywhere.</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-sky-700 mb-2">Accurate Calculations</h3>
                        <p className="text-gray-600 text-sm">Our calculators use standard financial formulas to provide precise EMI calculations and loan comparisons.</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-sky-700 mb-2">Educational Focus</h3>
                        <p className="text-gray-600 text-sm">We don&apos;t just provide tools – we educate users about financial concepts to help them make informed decisions.</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-sky-700 mb-2">User-Friendly Interface</h3>
                        <p className="text-gray-600 text-sm">Our intuitive design makes complex financial calculations simple and easy to understand.</p>
                    </div>
                </div>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Our Commitment to Privacy</h2>
                <p className="text-gray-700 mb-4">
                    We respect your privacy and do not collect or store any personal information. All calculations are performed locally in your browser, ensuring your financial data remains secure and private.
                </p>
                <p className="text-gray-700 mb-4">
                    For support or inquiries, contact us at:
                    <a
                        href="mailto:support@innoview.io"
                        className="text-blue-600 hover:text-blue-800 hover:underline underline-offset-1 font-medium transition duration-200">
                        support@innoview.io
                    </a>
                </p>
                
                <div className="mt-8 text-center">
                    <p className="text-gray-600 text-sm">
                        Thank you for choosing QuickEMI.in for your financial planning needs. Start exploring our tools today and take the first step towards informed financial decisions.
                    </p>
                </div>
            </div>
        </div>
        </>
    );
};

export default About;