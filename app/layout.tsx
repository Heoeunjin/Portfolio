import type { Metadata } from "next";
import { Noto_Sans_KR, Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { profile } from "@/data/profile";
import { pageMetadata, siteDescription, siteShareDescription, siteTitle, siteUrl } from "@/lib/site";
import "./globals.css";
import { MainLayout } from "@/components/layout/MainLayout";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s · ${profile.name}` },
  ...pageMetadata({ description: siteDescription, shareDescription: siteShareDescription, path: "/" }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${outfit.variable} ${notoSansKr.variable} antialiased`}>
        <MainLayout>{children}</MainLayout>
        {/* Vercel 배포에서만 수집되고, 로컬 개발 중에는 데이터를 보내지 않는다 */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
