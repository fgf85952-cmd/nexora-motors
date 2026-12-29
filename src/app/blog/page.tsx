import type { Metadata } from "next";
import { BlogClient } from "@/components/BlogClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;

export const metadata: Metadata = {
  title: "Blog & Japan Car Import Guides (30 Articles) | NEXORA MOTORS",
  description:
    "Read 30 in-depth Japanese used car export guides covering auction grades, JEVIC mileage checks, Toyota Land Cruiser Prado, Alphard, Prius, GT-R, Suzuki Jimny, and Ro-Ro shipping.",
  alternates: siteUrl ? { canonical: "/blog" } : undefined
};

export default function BlogPage() {
  return <BlogClient />;
}
