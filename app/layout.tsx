import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Viko Holdings LLC — Enterprise Automation & Strategic Technology",
  description:
    "Viko Holdings LLC is a holding company focused on enterprise automation systems, AI-powered operational infrastructure, and specialized business solutions. Operating brands include Raaamp and Control-V.",
  keywords: [
    "Viko Holdings",
    "Viko Holdings LLC",
    "enterprise automation",
    "operational infrastructure",
    "Raaamp",
    "Control-V",
    "holding company",
    "workflow automation",
    "business automation",
  ],
  openGraph: {
    title: "Viko Holdings LLC",
    description:
      "A holding company focused on enterprise automation systems, AI-powered operational infrastructure, and specialized business solutions.",
    type: "website",
    siteName: "Viko Holdings LLC",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
