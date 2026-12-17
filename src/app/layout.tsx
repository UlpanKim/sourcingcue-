import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL?.trim() || "https://sourcing1q.com",
  ),
  title: "소싱원큐 — 1688 링크 하나로 쿠팡 상세페이지까지",
  description:
    "4050 쿠팡 대표님을 위한 원큐 AI 소싱·경쟁사 분석·860px 상세페이지 자동 생성 서비스",
  icons: {
    icon: "/logo-140x140.png",
    apple: "/logo-140x140.png",
  },
  openGraph: {
    title: "소싱원큐 — 1688 링크 하나로 쿠팡 상세페이지까지",
    description:
      "4050 쿠팡 대표님을 위한 원큐 AI 소싱·경쟁사 분석·860px 상세페이지 자동 생성 서비스",
    url: "/",
    siteName: "소싱원큐",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/logo-140x140.png",
        width: 140,
        height: 140,
        alt: "소싱원큐",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
