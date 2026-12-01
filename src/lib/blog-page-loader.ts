import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS, type BlogPost } from "@/data/blog";
import type { Product } from "@/data/products";
import { getBlogPostBySlug } from "@/lib/blog-store";
import { getAllProducts } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export async function getDedicatedBlogMetadata(slug: string): Promise<Metadata> {
  const post =
    (await getBlogPostBySlug(slug)) ?? BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return { title: "게시글을 찾을 수 없습니다 | (주)아이씨테크" };
  }

  return buildPageMetadata({
    title: `${post.title} | 아이씨테크 기술 블로그`,
    description: post.excerpt,
    path: `/tech-blog/${post.slug}`,
    keywords: [post.category, "산업용 컴퓨터 기술자료", "산업용 메인보드 가이드"],
    type: "article",
  });
}

export async function getDedicatedBlogData(slug: string): Promise<{
  post: BlogPost;
  relatedProducts: Product[];
}> {
  const [storedPost, allProducts] = await Promise.all([
    getBlogPostBySlug(slug),
    getAllProducts(),
  ]);

  const post = storedPost ?? BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    notFound();
  }

  const relatedProducts = allProducts.filter((p) =>
    post.relatedProductSlugs.includes(p.slug)
  );

  return { post, relatedProducts };
}
