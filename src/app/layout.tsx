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

const siteUrl = "https://santhosh-pc.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Santhosh Ravi — Lead Software Engineer · Backend & system design",
  description:
    "Lead Software Engineer with 7+ years building, scaling, and leading B2B platforms — Node.js, TypeScript, Python, system design, and engineering mentorship. Currently at ClearDemand (formerly BungeeTech).",
  keywords: [
    "Santhosh Ravi",
    "Lead Software Engineer",
    "Backend Engineer",
    "Node.js",
    "TypeScript",
    "Python",
    "ClearDemand",
    "BungeeTech",
    "Xome",
    "System Design",
  ],
  authors: [{ name: "Santhosh Ravi" }],
  creator: "Santhosh Ravi",
  openGraph: {
    title: "Santhosh Ravi — Lead Software Engineer",
    description:
      "7+ years building and scaling B2B platforms. Currently leading engineering at ClearDemand.",
    url: siteUrl,
    siteName: "Santhosh Ravi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Santhosh Ravi — Lead Software Engineer",
    description:
      "7+ years building and scaling B2B platforms. Currently leading engineering at ClearDemand.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
