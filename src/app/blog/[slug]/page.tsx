import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blogData";
import { BlogDetailClient } from "@/components/BlogDetailClient";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | NEXORA MOTORS" };
  }
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;
  return {
    title: `${post.title} | NEXORA MOTORS BLOG`,
    description: post.excerpt,
    alternates: siteUrl ? { canonical: `/blog/${post.slug}` } : undefined
  };
}

export default async function BlogDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();
  return <BlogDetailClient post={post} />;
}
