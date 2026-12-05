Search Console verification steps for quickemi.in

STATUS: The code-side scaffold is done. `src/components/SEO.tsx` now renders
  <meta name="google-site-verification" content="..." />
whenever the NEXT_PUBLIC_GSC_VERIFICATION environment variable is set, on every
page (since every page renders the shared SEO component). Nothing further needs
to change in code — the remaining steps below are actions you take in the Google
Search Console UI and your deployment environment, not in this repo.

1) Preferred: Domain property (recommended)
   - In Google Search Console, choose "Domain" property.
   - Google will provide a DNS TXT record value, e.g.:
     "google-site-verification=abc123example"
   - Add this TXT record to your domain registrar's DNS records for "quickemi.in".
   - Wait for DNS propagation (can be instant to 24-48 hours) and click "Verify".
   - This method doesn't need the meta tag at all — skip step 2 if you use this.

2) Alternative: URL-prefix property (quick, uses the scaffold above)
   - In Search Console, choose URL-prefix and enter: https://quickemi.in
   - Choose "HTML tag" method. Google gives you a tag like:
     <meta name="google-site-verification" content="REPLACE_WITH_GOOGLE_CODE" />
   - Take just the `content` value (the code after `content="`) and set it as
     NEXT_PUBLIC_GSC_VERIFICATION in your deployment environment (e.g. the EC2
     host's environment, or wherever `npm run build` / PM2 picks up env vars for
     this app) — no code change needed, the SEO component already reads it.
   - Rebuild/redeploy, then click "Verify" in Search Console.

Notes & tips
- Domain verification covers all subdomains. URL-prefix only verifies the exact protocol+host+path.
- If you need the HTML file method instead, Search Console gives a small HTML file which you must place at https://quickemi.in/googleXXXX.html
- After verifying, submit your sitemap (https://quickemi.in/sitemap.xml) under "Sitemaps" in Search Console — this is the step that actually gets pages crawled/indexed and gives you real search performance data. Skipping it is why ranking has been hard to diagnose so far.
