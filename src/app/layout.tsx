import type { Metadata } from "next";
import { Poppins, Jersey_20 } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import { siteMeta } from "@/data/portfolio";
import "./globals.css";

const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins" 
});

const jersey = Jersey_20({ 
  subsets: ["latin"], 
  weight: ["400"],
  display: "swap",
  variable: "--font-jersey",
  adjustFontFallback: false
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteMeta.title,
  description: siteMeta.description,
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description: siteMeta.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${jersey.variable} font-sans`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
