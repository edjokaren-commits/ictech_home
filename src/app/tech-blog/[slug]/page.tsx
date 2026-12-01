import type { Metadata } from "next";
import BlogDetailView from "@/components/blog/BlogDetailView";
import {
  getDedicatedBlogData,
  getDedicatedBlogMetadata,
} from "@/lib/blog-page-loader";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getDedicatedBlogMetadata(slug);
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { post, relatedProducts } = await getDedicatedBlogData(slug);

  return <BlogDetailView post={post} relatedProducts={relatedProducts} />;
}
