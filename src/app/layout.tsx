import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/AppContext";

export const metadata: Metadata = {
  title: "Nexora Motors — Direct Japan Used Cars & Luxury JDM Exports",
  description:
    "Nexora Motors exports hand-selected, USS/TAA auction-grade Japanese used cars directly from Yokohama, Tokyo, and Kobe to Pakistan and worldwide.",
  keywords: [
    "Nexora Motors",
    "Japan Used Cars",
    "Japanese Car Auction Export",
    "USS Tokyo Auctions",
    "Karachi Port Qasim Car Import",
    "JDM Sports Cars",
    "Land Cruiser 300 ZX Japan"
  ],
  openGraph: {
    title: "Nexora Motors — Direct Japan Used Cars & Luxury JDM Exports",
    description:
      "Hand-selected Grade 4.5 & 5A Japanese vehicles exported directly from Yokohama to Karachi and worldwide.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-zinc-900 dark:bg-[#050505] dark:text-white transition-colors duration-300 selection:bg-[#DA291C] selection:text-white overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:bg-[#DA291C] focus:text-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-widest"
        >
          SKIP TO CONTENT
        </a>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
