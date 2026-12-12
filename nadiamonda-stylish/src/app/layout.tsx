import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });

export const metadata: Metadata = {
  title: "Nadiamonda Stylish | نادياموندا ستايلش - Multi-Brand COD Store Morocco",
  description: "Nadiamonda Stylish - متجر متعدد العلامات الفاخرة في المغرب. Queen Stylish, King Stylish, QS Accessories, HighTech. الدفع عند الاستلام.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://nadiamonda-stylish.vercel.app"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-sans min-h-screen flex flex-col bg-[#F7F7F5] text-[#1a1a1a] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
