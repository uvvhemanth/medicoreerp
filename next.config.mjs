/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Hide the floating Next.js "N" badge in local development
  devIndicators: false,
  experimental: {
    agentUpgrade: "security",
  },
  // Pricing + Resources dropdown pages temporarily removed from the marketing site
  async redirects() {
    return [
      { source: "/pricing", destination: "/demo", permanent: true },
      { source: "/pricing/roi-calculator", destination: "/demo", permanent: true },
      // Retired marketing URLs — 308 so Google drops them from the index queue
      { source: "/resources/guides", destination: "/resources", permanent: true },
      { source: "/resources/guides/:path*", destination: "/resources", permanent: true },
      { source: "/resources/webinars", destination: "/resources", permanent: true },
      { source: "/resources/webinars/:path*", destination: "/resources", permanent: true },
      { source: "/resources/glossary", destination: "/resources", permanent: true },
      { source: "/resources/glossary/:path*", destination: "/resources", permanent: true },
      { source: "/resources/changelog", destination: "/resources", permanent: true },
      { source: "/customers", destination: "/", permanent: true },
      { source: "/customers/:path*", destination: "/", permanent: true },
      { source: "/compare", destination: "/", permanent: true },
      { source: "/compare/:path*", destination: "/", permanent: true },
      { source: "/developers", destination: "/interoperability", permanent: true },
      { source: "/developers/:path*", destination: "/interoperability", permanent: true },
      { source: "/company/careers", destination: "/company/about", permanent: true },
      { source: "/company/careers/:path*", destination: "/company/about", permanent: true },
      { source: "/company/partners", destination: "/company/about", permanent: true },
      { source: "/company/press", destination: "/company/about", permanent: true },
      { source: "/solutions/clinics", destination: "/solutions/clinic-management-software", permanent: true },
      { source: "/solutions/hospitals", destination: "/solutions/hospital-management-software", permanent: true },
      { source: "/solutions/diagnostics", destination: "/solutions/diagnostic-lab-management-software", permanent: true },
      { source: "/solutions/laboratory-management-software", destination: "/solutions/diagnostic-lab-management-software", permanent: true },
      { source: "/solutions/pharmacy", destination: "/solutions/pharmacy-management-software", permanent: true },
      { source: "/solutions/enterprise", destination: "/solutions/enterprise-healthcare-erp", permanent: true },
      { source: "/solutions/government", destination: "/solutions/government-payer-management", permanent: true },
      { source: "/ai/predictive-ops", destination: "/ai/predictive-operations", permanent: true },
      { source: "/product/emr", destination: "/product/electronic-medical-records", permanent: true },
      { source: "/product/clinical", destination: "/product/clinical-emr-opd-ipd", permanent: true },
      { source: "/product/lab", destination: "/product/laboratory", permanent: true },
      { source: "/product/hrm", destination: "/product/workforce-hrm", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), geolocation=(), payment=(), usb=()" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests" },
        ],
      },
      {
        source: "/opengraph-image",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/opengraph-image/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon.png" }];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "i.pravatar.cc" },
      { protocol: "https", hostname: "api.dicebear.com" },
    ],
  },
};

export default nextConfig;
