import React from "react";
import { BRANDS } from "@/data/nexoraData";
import { BrandShowroomClient } from "@/components/BrandShowroomClient";

export function generateStaticParams() {
  return BRANDS.map((b) => ({ slug: b.slug }));
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BrandShowroomClient slug={slug} />;
}
