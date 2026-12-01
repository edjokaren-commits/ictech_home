import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/lib/blog-store";
import { getAllProducts } from "@/lib/products-store";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.ictech.co.kr").replace(/\/+$/, "");

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, blogPosts] = await Promise.all([
    getAllProducts(),
    getAllBlogPosts(),
  ]);

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/tech-blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const seenProductSlugs = new Set<string>();
  const productRoutes: MetadataRoute.Sitemap = products
    .filter((product) => {
      if (!product.slug || seenProductSlugs.has(product.slug)) return false;
      seenProductSlugs.add(product.slug);
      return true;
    })
    .map((product) => ({
      url: `${SITE_URL}/products/${product.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    }));

  const seenBlogSlugs = new Set<string>();
  const blogRoutes: MetadataRoute.Sitemap = blogPosts
    .filter((post) => {
      if (!post.slug || seenBlogSlugs.has(post.slug)) return false;
      seenBlogSlugs.add(post.slug);
      return true;
    })
    .map((post) => {
      const parsedDate = post.publishedAt ? new Date(post.publishedAt) : now;
      const lastModified = Number.isNaN(parsedDate.getTime()) ? now : parsedDate;
      return {
        url: `${SITE_URL}/tech-blog/${post.slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.75,
      };
    });

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
