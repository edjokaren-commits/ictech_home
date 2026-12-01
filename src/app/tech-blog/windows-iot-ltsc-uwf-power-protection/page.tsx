import type { Metadata } from "next";
import BlogDetailView from "@/components/blog/BlogDetailView";
import {
  getDedicatedBlogData,
  getDedicatedBlogMetadata,
} from "@/lib/blog-page-loader";

const SLUG = "windows-iot-ltsc-uwf-power-protection";
export const dynamic = "force-dynamic";

export function generateMetadata(): Promise<Metadata> {
  return getDedicatedBlogMetadata(SLUG);
}

export default async function UwfProtectionBlogPage() {
  const { post, relatedProducts } = await getDedicatedBlogData(SLUG);
  return <BlogDetailView post={post} relatedProducts={relatedProducts} />;
}
