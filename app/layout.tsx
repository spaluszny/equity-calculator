import type { Metadata } from "next";

import { Inter } from 'next/font/google';
import "./globals.css";


const inter = Inter({
  variable: "--font-inter",
  subsets: ['latin']
});


export const metadata: Metadata = {
  title: "Equity Calculator",
  description: "Use this calculator to find out how much you could earn from your stake in a company.",
  icons: {
    icon: "./favicon.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
