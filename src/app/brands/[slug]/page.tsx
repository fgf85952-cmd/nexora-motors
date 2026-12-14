import React from "react";
import type { Metadata } from "next";
import { BRANDS } from "@/data/nexoraData";
import { BrandShowroomClient } from "@/components/BrandShowroomClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;

export function generateStaticParams() {
  return BRANDS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const brand = BRANDS.find((item) => item.slug === slug);
  if (!brand) return { title: "Japanese Cars" };

  const title = `${brand.name} Cars from Japan`;
  const description = `Browse ${brand.name} models and verified ready-stock Japanese import listings from Nexora Motors. Explore inspected stock units and direct export options.`;

  return {
    title,
    description,
    alternates: siteUrl ? { canonical: `/brands/${brand.slug}` } : undefined,
    openGraph: { type: "website", title, description }
  };
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BrandShowroomClient slug={slug} />;
}
