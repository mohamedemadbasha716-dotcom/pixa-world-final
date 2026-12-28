import type { NextConfig } from "next";

// Security headers for every route. SAMEORIGIN (not DENY) because the English
// adventure embeds its own pages in a same-origin iframe. Microphone stays
// allowed for first-party speech practice.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), geolocation=(), microphone=(self)" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  // Standalone only for the Cloudflare (OpenNext) build; Vercel stays default.
  ...(process.env.CF_BUILD==='1'?{output:'standalone' as const,outputFileTracingRoot:import.meta.dirname,experimental:{webpackMemoryOptimizations:true,cpus:1}}:{}),
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  async redirects() {
    // عالم الكبار متوقف مؤقتًا بقرار المالك: كل مساراته ترجع للرئيسية
    return [
      { source: "/adults-world/:path*", destination: "/", permanent: false },
      // التصاميم الإنجليزية القديمة مرفوضة: كل مساراتها ترجع لمدخل الإنجليزي المعتمد
      { source: "/english-character-and-map", destination: "/english-grades", permanent: false },
      { source: "/english-phonics-lesson", destination: "/english-grades", permanent: false },
      { source: "/english-numbers-lesson", destination: "/english-entry", permanent: false },
      { source: "/english-identity", destination: "/english-entry", permanent: false },
      { source: "/levels/:path*", destination: "/english-entry", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
