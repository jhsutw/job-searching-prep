import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jhsutw.github.io/job-searching-prep/"),
  title: "Job Search Launchpad 2027",
  description: "六個月求職準備、打卡、投遞與公司分級儀表板。",
  openGraph: {
    title: "Job Search Launchpad 2027",
    description: "500 applications · 26 weeks · US / NL / DE",
    images: ["/job-searching-prep/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Job Search Launchpad 2027",
    description: "500 applications · 26 weeks · US / NL / DE",
    images: ["/job-searching-prep/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
