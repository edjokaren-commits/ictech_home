import type { Metadata } from "next";
import BlogDetailView from "@/components/blog/BlogDetailView";
import {
  getDedicatedBlogData,
  getDedicatedBlogMetadata,
} from "@/lib/blog-page-loader";

const SLUG = "industrial-serial-rs232-rs422-rs485-guide";
export const dynamic = "force-dynamic";

export function generateMetadata(): Promise<Metadata> {
  return getDedicatedBlogMetadata(SLUG);
}

export default async function SerialGuideBlogPage() {
  const { post, relatedProducts } = await getDedicatedBlogData(SLUG);
  return <BlogDetailView post={post} relatedProducts={relatedProducts} />;
}
