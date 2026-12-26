import type { Metadata } from "next";
import { AtelierEditionsClient } from "@/components/AtelierEditionsClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;

export const metadata: Metadata = {
  title: "Nexora Atelier Editions | NEXORA MOTORS JAPAN",
  description:
    "Curated Grade 5A and 4.5A JDM sports icons, flagship executive saloons, and bespoke expedition 4x4 allocations sourced directly in Japan with 180-point micron audit and enclosed shipping.",
  alternates: siteUrl ? { canonical: "/atelier" } : undefined
};

export default function AtelierPage() {
  return <AtelierEditionsClient />;
}
