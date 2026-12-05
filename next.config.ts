import type { NextConfig } from "next";
import path from 'path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  experimental: {
    optimizePackageImports: ['chart.js', 'jspdf', 'xlsx', 'react-icons'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // `swcMinify` is no longer a valid top-level option in newer Next.js versions;
  // SWC minification is enabled by default. Remove the option to avoid warnings.
  // Set `outputFileTracingRoot` to silence workspace/root detection warnings
  // when multiple lockfiles exist on the machine.
  outputFileTracingRoot: path.resolve(__dirname),
  async redirects() {
    return [
      // /privacy used to be a separate "summary" page that contradicted the
      // real policy at /blog/privacy-policy (it claimed no ad identifiers
      // were used, despite the site running AdSense) — now it's one canonical URL.
      { source: '/privacy', destination: '/blog/privacy-policy', permanent: true },
    ];
  },
};

export default nextConfig;