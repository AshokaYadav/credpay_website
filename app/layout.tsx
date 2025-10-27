import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
import 'aos/dist/aos.css';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KredPay - Instant Mobile Recharge & Bill Payments Online",
  description: "KredPay - instant mobile recharge, DTH recharge & bill payments. Secure, fast, and reliable digital payments with cashback offers.",
  keywords: "mobile recharge, prepaid recharge, postpaid bill payment, DTH recharge, digital payments, instant recharge, cashback offers, bill payments, KredPay",
  authors: [{ name: "KashishIndiapvtltd" }],
  creator: "KredPay",
  publisher: "KredPay",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://kredpay.in'), 
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "KredPay - Mobile Recharge & Bill Payments",
    description: "Instant mobile recharge, DTH recharge, and bill payment services. Quick, secure, and reliable digital payments with exclusive cashback offers.",
    url: 'https://kredpay.com', // Replace with your actual domain
    siteName: 'KredPay',
    images: [
      {
        url: '/icon.png', // Add your OpenGraph image
        width: 1200,
        height: 630,
        alt: 'KredPay - Mobile Recharge App',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  


  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'theme-color': '#000000', // Replace with your brand color
  },
  
  category: 'Financial Services',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer/>
      </body>
    </html>
  );
}
