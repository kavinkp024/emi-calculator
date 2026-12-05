import Head from "next/head";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  pathname?: string;
  /** Extra JSON-LD nodes (FAQPage, SoftwareApplication, BreadcrumbList, ...)
   *  merged into the base @graph alongside WebSite/Organization/WebPage. */
  structuredData?: object[];
}

export default function SEO({ title, description, keywords, pathname = "/", structuredData = [] }: SEOProps) {
  const siteUrl = "https://quickemi.in";
  const canonical = `${siteUrl}${pathname}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}#website`,
        "url": siteUrl,
        "name": "EMI Calculator India",
        "description": description || "EMI Calculator and loan planning tools",
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}#organization`,
        "name": "EMI Calculator India",
        "url": siteUrl,
        "logo": `${siteUrl}/favicon.ico`
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        "url": canonical,
        "name": title,
        "isPartOf": { "@id": `${siteUrl}#website` }
      },
      ...structuredData,
    ]
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={canonical} />
      {process.env.NEXT_PUBLIC_GSC_VERIFICATION && (
        <meta name="google-site-verification" content={process.env.NEXT_PUBLIC_GSC_VERIFICATION} />
      )}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
      <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </Head>
  );
}
