import type { Metadata } from "next";
import "./globals.css";
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { sectionProps } from "../types/site";

export const metadata: Metadata = {
  title: "EMBLEX | Embassies & Consulates",
  description:
    "Your Gateway to Embassy & Consular Services. Visa Assistance, Consular Support, and Travel Guidance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#1a2421] font-sans">
        <TopBar {...sectionProps.topBar} />
        <Navbar {...sectionProps.navbar} />
        <div className="flex-1 flex flex-col">{children}</div>
        <Footer {...sectionProps.footer} />
      </body>
    </html>
  );
}
