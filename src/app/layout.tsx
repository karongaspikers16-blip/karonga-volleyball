import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer"; // <-- Import the Footer

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Karonga Spikers Volleyball Club",
  description: "Official website of Karonga Spikers Volleyball Club",
};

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
        <Header />   {/* Fixed header */}
        
        {/* Add top padding equal to header height (adjust if your header height is different) */}
        <main className="pt-20">
          {children}  {/* Page content */}
        </main>
        
        <Footer />   {/* Footer appears on all pages */}
      </body>
    </html>
  );
}
