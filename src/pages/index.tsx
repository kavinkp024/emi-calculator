import SEO from '../components/SEO';
import SEOConfig from '../../next-seo.config';
import HomePage from '../components/HomePage';

// Kept in sync manually with the visible "Frequently Asked Questions" block in
// HomePage.tsx — Google requires FAQPage structured data to match on-page text.
const homeFaqSchema = {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the EMI calculation formula?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "EMI = [P × R × (1+R)^N] / [(1+R)^N-1], where P is the principal amount, R is the monthly interest rate, and N is the tenure in months.",
      },
    },
    {
      "@type": "Question",
      "name": "How accurate is this EMI calculator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our calculator uses standard banking formulas and provides highly accurate results. However, actual EMIs may vary slightly due to processing fees and other charges.",
      },
    },
    {
      "@type": "Question",
      "name": "Can I use this for business loans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, the EMI calculation formula works for all types of loans including business loans, education loans, and other term loans.",
      },
    },
  ],
};

const softwareApplicationSchema = {
  "@type": "SoftwareApplication",
  "name": "EMI Calculator India",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Web",
  "url": "https://quickemi.in",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "INR",
  },
};

export default function Home() {
  return (
    <>
      <SEO
        title={SEOConfig.title}
        description={SEOConfig.description}
        keywords="emi, quick emi, EMI calculator,Loan EMI Calculator, Home Loan EMI Calculator, Car Loan EMI Calculator, Personal Loan EMI Calculator,EMI Calculator India,Online EMI Calculator, Monthly installment calculator, Loan repayment calculator, Easy EMI calculation,Loan amount calculator"
        structuredData={[homeFaqSchema, softwareApplicationSchema]}
      />
      <main>
        <HomePage />
      </main>
    </>
  );
}
