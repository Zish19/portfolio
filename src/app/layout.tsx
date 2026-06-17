import type { Metadata } from "next";
import { Poppins, Jersey_20 } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins" 
});

const jersey = Jersey_20({ 
  subsets: ["latin"], 
  weight: ["400"],
  variable: "--font-jersey",
  adjustFontFallback: false
});

export const metadata: Metadata = {
  title: "Shivam Kumar | Portfolio",
  description: "I build software systems across AI, cloud, backend, and full-stack engineering.",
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
