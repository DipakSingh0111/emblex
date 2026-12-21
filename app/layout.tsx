import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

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
    <html lang="en" className={`${poppins.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#1a2421] font-sans">
        {children}
      </body>
    </html>
  );
}
