import React from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import SEO from '../../components/SEO';
import Breadcrumbs, { getBreadcrumbSchema } from '../../components/Breadcrumbs';

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Articles", href: "/blog/articles" }, { label: "Privacy Policy" }];
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const PrivacyPolicy = () => {

    return (
        <>
        <SEO
          title="Privacy Policy | EMI Calculator India"
          description="How EMI Calculator India collects, uses, and protects your data, including our use of Google AdSense and cookies for advertising."
          pathname="/blog/privacy-policy"
          structuredData={[breadcrumbSchema]}
        />
        <div className={`${inter.className} bg-gradient-to-br from-purple-100 to-purple-50 min-h-screen pb-20 text-gray-900`}>
            <div className="max-w-4xl mx-auto px-6 py-12 font-light">
                <Breadcrumbs items={breadcrumbItems} />
                <h1 className="text-4xl text-sky-700 mb-6 font-light">
                    Privacy Policy
                </h1>
                <p className="text-gray-700 mb-4">
                    At QuickEMI.in, we are committed to protecting your privacy. This Privacy Policy explains our data practices for our EMI calculator website. We do not collect, store, or process any personal user data.
                </p>
                
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">No Personal Data Collection</h2>
                <p className="text-gray-700 mb-4">
                    Our EMI calculator operates entirely in your browser. We do not:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                    <li>Collect or store any loan amounts, interest rates, or tenure information you enter</li>
                    <li>Require user registration or account creation</li>
                    <li>Store any personal or financial information on our servers</li>
                    <li>Track individual user sessions or maintain user profiles</li>
                </ul>
                
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Anonymous Usage Data</h2>
                <p className="text-gray-700 mb-4">
                    We may collect anonymous, non-personal information such as:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                    <li>General website traffic statistics</li>
                    <li>Browser type and device information (anonymized)</li>
                    <li>Pages visited and time spent on site (aggregate data only)</li>
                </ul>
                
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Google AdSense</h2>
                <p className="text-gray-700 mb-4">
                    We use Google AdSense to display advertisements. Google may use cookies to serve ads based on your visits to our site and other sites on the Internet. You can opt out of personalized advertising by visiting Google&apos;s Ad Settings.
                </p>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Third-Party Links</h2>
                <p className="text-gray-700 mb-4">
                    Our website may contain external links. We are not responsible for their privacy practices.</p>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Data Security</h2>
                <p className="text-gray-700 mb-4">
                    Since we do not collect or store personal data, there are no personal information security concerns related to our website. All calculations are performed locally in your browser.
                </p>
                
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Cookies</h2>
                <p className="text-gray-700 mb-4">
                    Our website may use cookies for:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                    <li>Essential website functionality</li>
                    <li>Google AdSense advertisement delivery</li>
                    <li>Anonymous analytics (Google Analytics, if implemented)</li>
                </ul>
                <p className="text-gray-700 mb-4">
                    You can disable cookies in your browser settings, though this may affect website functionality.
                </p>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Changes to This Policy</h2>
                <p className="text-gray-700 mb-4">
                    We may update this Privacy Policy from time to time. Any changes will be posted on this page. Since we do not collect personal data, any changes will primarily relate to third-party services or website functionality.
                </p>
                <p className="text-gray-700 mb-4">
                    <strong>Last Updated:</strong> December 15, 2025
                </p>
                <h2 className="text-2xl font-light text-sky-600 mt-8 mb-3">Contact Information</h2>
                <p className="text-gray-700 mb-4">
                    If you have any questions about this Privacy Policy, please contact us:
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-gray-700 mb-2"><strong>Email:</strong> <a href="mailto:support@innoview.io" className="text-blue-600 hover:text-blue-800 underline"> support@innoview.io</a></p>
                    <p className="text-gray-700"><strong>Website:</strong><Link href={'/'} className="text-blue-600 hover:text-blue-800 underline">QuickEMI.in</Link></p>
                </div>
            </div>
        </div>
        </>
    );
};

export default PrivacyPolicy;