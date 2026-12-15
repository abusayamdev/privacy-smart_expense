import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "../site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Smart Expense — Personal finance tracker, every feature free",
  description:
    "Smart Expense is a local-first personal finance tracker. Track income and expenses, budgets, savings goals, accounts and multi-currency balances. Every tool is free; Premium removes ads and raises the AI assistant's limits.",
  icons: { icon: "/logo.png" },
  openGraph: {
    title: "Smart Expense — Personal finance, tracked on your device",
    description:
      "Local-first expense tracking with budgets, savings goals, analytics, PDF/Excel reports and cloud backup. Premium removes ads and raises AI limits.",
    type: "website",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
