import React from "react";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Terms & Conditions" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const TermsConditions = () => {

    return (
        <>
        <SEO
          title="Terms & Conditions | EMI Calculator India"
          description="Terms of use for EMI Calculator India, including acceptable use, our no-financial-advice disclaimer, and third-party services we use."
          pathname="/blog/terms-conditions"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl font-bold text-sky-700 mb-6 font-light">
                    Terms & Conditions 
                </h1>
                <p className="text-gray-700 mb-4">
                    Welcome to QuickEMI.in. By accessing and using our website, you agree to be bound by these Terms and Conditions. Please read them carefully before using our services.
                </p>
                <p className="text-gray-700 mb-4">
                    <strong>Last Updated:</strong> December 15, 2025
                </p>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Service Description</h2>
                <p className="text-gray-700 mb-4">
                    QuickEMI.in provides free online EMI calculators, loan comparison tools, and financial educational content. Our services include:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                    <li>Home loan, personal loan, and car loan EMI calculators</li>
                    <li>Loan comparison and prepayment calculators</li>
                    <li>Financial planning tools and educational articles</li>
                    <li>PDF and Excel export features for calculations</li>
                </ul>
                
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Acceptable Use</h2>
                <p className="text-gray-700 mb-4">
                    You may use our website for legitimate financial planning purposes. You agree not to:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                    <li>Use the service for any unlawful purpose</li>
                    <li>Attempt to disrupt or interfere with the website&apos;s functionality</li>
                    <li>Copy, reproduce, or redistribute our content without permission</li>
                    <li>Use automated tools to access our services excessively</li>
                </ul>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Disclaimer - No Financial Advice</h2>
                <p className="text-gray-700 mb-4">
                    <strong>Important:</strong> The information and tools provided on QuickEMI.in are for educational and informational purposes only. We do not provide financial, investment, legal, or tax advice.
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                    <li>All calculations are estimates and for illustration purposes only</li>
                    <li>Actual loan terms may vary based on lender policies and your credit profile</li>
                    <li>You should consult with qualified financial advisors before making any financial decisions</li>
                    <li>We are not responsible for any financial decisions you make based on our tools</li>
                </ul>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Accuracy of Information</h2>
                <p className="text-gray-700 mb-4">
                    While we strive to provide accurate and up-to-date information, we cannot guarantee the accuracy, completeness, or timeliness of all content. Interest rates, loan terms, and financial regulations change frequently.
                </p>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Intellectual Property</h2>
                <p className="text-gray-700 mb-4">
                    All content on QuickEMI.in, including calculators, articles, design, and code, is protected by copyright and other intellectual property laws. You may:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                    <li>Use our calculators for personal financial planning</li>
                    <li>Share links to our website</li>
                    <li>Print or save results from our calculators for personal use</li>
                </ul>
                <p className="text-gray-700 mb-4">
                    You may not reproduce, distribute, or create derivative works without written permission.
                </p>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Third-Party Services</h2>
                <p className="text-gray-700 mb-4">
                    Our website may contain advertisements served by Google AdSense and links to external websites. We are not responsible for:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                    <li>The content, privacy practices, or terms of third-party websites</li>
                    <li>Products or services advertised on our site</li>
                    <li>Any transactions you may enter into with advertisers</li>
                </ul>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Limitation of Liability</h2>
                <p className="text-gray-700 mb-4">
                    To the fullest extent permitted by law, QuickEMI.in and its operators shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                    <li>Use of our calculators or information</li>
                    <li>Errors or inaccuracies in calculations</li>
                    <li>Website downtime or technical issues</li>
                    <li>Financial decisions made based on our tools</li>
                </ul>
                
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Changes to Terms</h2>
                <p className="text-gray-700 mb-4">
                    We reserve the right to modify these terms at any time. Changes will be posted on this page with the updated date. Continued use of the website constitutes acceptance of modified terms.
                </p>
                
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Contact Information</h2>
                <p className="text-gray-700 mb-4">
                    For questions about these Terms and Conditions, contact us at:
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-gray-700 mb-2"><strong>Email:</strong> support@innoview.io</p>
                    <p className="text-gray-700"><strong>Website:</strong> QuickEMI.in</p>
                </div>
            </div>
        </div>
        </>
    );
};

export default TermsConditions;