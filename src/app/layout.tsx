import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import ProgressSaveNotice from "@/components/ProgressSaveNotice";
import MigrateOnLoad from "@/components/MigrateOnLoad";
import AdminInit from "@/components/AdminInit";
import ReceiptNotice from "@/components/ReceiptNotice";
import GlobalReturnFix from "./components/GlobalReturnFix";
import ChunkHeal from "./components/ChunkHeal";
import AddToHomeScreen from "@/app/components/AddToHomeScreen"; // 🆕 استيراد بوب أب الإضافة للشاشة

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 🆕 إعدادات الميتا داتا الجديدة اللي بتعرف الموبايل إن ده أبلكيشن (PWA)
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Pixa World - تعلم اللغات",
  description: "تطبيق تفاعلي لتعلم اللغات بطريقة ممتعة",
  openGraph: {
    title: "Pixa World - تعلم اللغات",
    description: "تطبيق تفاعلي لتعلم اللغات بطريقة ممتعة",
    type: "website",
    locale: "ar",
    url: SITE_URL,
    siteName: "Pixa World",
  },
  twitter: {
    card: "summary",
    title: "Pixa World - تعلم اللغات",
    description: "تطبيق تفاعلي لتعلم اللغات بطريقة ممتعة",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Pixa World - تعلم اللغات",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/icon-192.png", sizes: "180x180", type: "image/png" },
    ],
  },
  other: {
    "mobile-web-app-capable": "yes",
    // Build identity lives in /api/build only. A meta tag baked into a statically generated
    // page and a route answering at request time can describe different deployments (they did,
    // six reads out of six), so there is exactly one place to read it from now.
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#07090D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AdminInit /><MigrateOnLoad /><ProgressSaveNotice /><ReceiptNotice /> {/* هيشتغل في كل الصفحات */}
        <ChunkHeal />
        <GlobalReturnFix /> {/* يظبط كل الدروس تلقائي - يرجع لنفس الخريطة */}
        
        {children}
        
        <AddToHomeScreen /> {/* 🆕 البوب أب بتاع تثبيت المنصة على الموبايل */}
      </body>
    </html>
  );
}