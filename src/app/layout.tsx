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

export const metadata: Metadata = {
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
