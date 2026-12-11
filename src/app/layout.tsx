import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/AppContext";
import { SplashIntro } from "@/components/SplashIntro";
import { ComingSoonGate } from "@/components/ComingSoonGate";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;

export const metadata: Metadata = {
  title: {
    default: "Nexora Motors | Japanese Used Cars & JDM Exports",
    template: "%s | Nexora Motors"
  },
  description:
    "Buy verified Japanese used cars direct from Yokohama. Browse auction-grade JDM sports cars, luxury sedans and SUVs with export support to Pakistan and worldwide.",
  keywords: [
    "Nexora Motors",
    "Japanese used cars for sale",
    "Japan car exports to Pakistan",
    "JDM cars",
    "Japanese car auction",
    "Yokohama car exporter",
    "used cars Karachi",
    "Toyota Land Cruiser Japan",
    "Lexus Japan import"
  ],
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    type: "website",
    siteName: "Nexora Motors",
    locale: "en_US",
    title: "Nexora Motors | Japanese Used Cars & JDM Exports",
    description:
      "Browse verified Japanese auction-grade cars and arrange export from Yokohama to Pakistan and worldwide."
  },
  twitter: {
    card: "summary",
    title: "Nexora Motors | Japanese Used Cars & JDM Exports",
    description:
      "Browse verified Japanese auction-grade cars and arrange export from Yokohama to Pakistan and worldwide."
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
        <AppProvider>
          <SplashIntro />
          <ComingSoonGate>{children}</ComingSoonGate>
        </AppProvider>
      </body>
    </html>
  );
}
