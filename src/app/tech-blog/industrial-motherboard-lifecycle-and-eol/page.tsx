import type { Metadata } from "next";
import BlogDetailView from "@/components/blog/BlogDetailView";
import {
  getDedicatedBlogData,
  getDedicatedBlogMetadata,
} from "@/lib/blog-page-loader";

const SLUG = "industrial-motherboard-lifecycle-and-eol";
export const dynamic = "force-dynamic";

export function generateMetadata(): Promise<Metadata> {
  return getDedicatedBlogMetadata(SLUG);
}

export default async function MotherboardEolBlogPage() {
  const { post, relatedProducts } = await getDedicatedBlogData(SLUG);
  return <BlogDetailView post={post} relatedProducts={relatedProducts} />;
}
