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
  title: "Shahzain — Premium Calculator",
  description:
    "Shahzain Calculator — a sleek, premium calculator built with Next.js and Tailwind CSS.",
  keywords: ["calculator", "shahzain", "premium calculator", "next.js", "tailwind css"],
  openGraph: {
    title: "Shahzain — Premium Calculator",
    description:
      "A sleek, premium calculator built with Next.js and Tailwind CSS by Shahzain.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex h-full flex-col">{children}</body>
    </html>
  );
}