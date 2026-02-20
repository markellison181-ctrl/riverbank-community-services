import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Riverbank Community Services | Affordable Housing for Ontario Communities",
  description: "Riverbank Community Services is a non-profit organization dedicated to acquiring, preserving, and creating affordable housing across Ontario communities.",
  keywords: ["affordable housing", "non-profit", "Ontario", "community housing", "CMHC", "Toronto"],
  openGraph: {
    title: "Riverbank Community Services",
    description: "Preserving and creating affordable housing across Ontario communities.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
