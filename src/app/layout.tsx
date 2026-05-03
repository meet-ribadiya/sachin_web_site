import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import FloatingCallButton from "@/components/floating-call-button";
import ClientWrapper from "@/components/client-wrapper";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sachin Baravaliya | Chartered Accountant",
  description:
    "SB Accounting Office delivers premium audit, taxation, advisory, and compliance support in Ahmedabad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ClientWrapper />
        <Navbar />
        <main className="relative flex-grow pt-20">{children}</main>
        <Footer />
        <FloatingCallButton />
      </body>
    </html>
  );
}
