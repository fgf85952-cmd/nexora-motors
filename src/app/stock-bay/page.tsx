import type { Metadata } from "next";
import { DealerStockBayClient } from "@/components/DealerStockBayClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;

export const metadata: Metadata = {
  title: "Verified Dealer Stock Bay | NEXORA MOTORS JAPAN",
  description:
    "Explore Nexora Motors Yokohama, Kobe, Osaka, Nagoya, Incheon, and Singapore ready-export stock bays across 24 verified global makers with JEVIC verification and direct Ro-Ro booking.",
  alternates: siteUrl ? { canonical: "/stock-bay" } : undefined
};

export default function StockBayPage() {
  return <DealerStockBayClient />;
}
