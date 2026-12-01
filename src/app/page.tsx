import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import CoreServicesSection from "@/components/home/CoreServicesSection";
import WhyICTechSection from "@/components/home/WhyICTechSection";
import ApplicationsSection from "@/components/home/ApplicationsSection";
import TechBlogPreviewSection from "@/components/home/TechBlogPreviewSection";
import ProcessAndCTASection from "@/components/home/ProcessAndCTASection";
import { getAllProducts } from "@/lib/products-store";
import { getAllBlogPosts } from "@/lib/blog-store";
import { getHeroSettings, buildHeroSlides } from "@/lib/hero-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "아이씨테크(ICTech) | 산업용 컴퓨터 · 산업용 메인보드 · 맞춤형 임베디드 전문",
  description:
    "1997년 설립, 대만 IEI 공식 파트너 (주)아이씨테크. 팬리스 산업용 컴퓨터, 장기 공급 산업용 메인보드, PICMG 1.3 SBC, 랙마운트 IPC 및 OEM/ODM 맞춤 제작 전문.",
  path: "/",
  keywords: [
    "산업용 컴퓨터",
    "산업용 메인보드",
    "팬리스 산업용 컴퓨터",
    "임베디드 시스템",
    "IEI 공식 대리점",
  ],
});

export default async function HomePage() {
  const [products, blogPosts, heroSettings] = await Promise.all([
    getAllProducts(),
    getAllBlogPosts(),
    getHeroSettings(),
  ]);

  const heroSlides = buildHeroSlides(products, heroSettings);

  const preferredSlugs = ["imba-r680", "pcie-rpl-q670", "tank-xm811"];
  const preferred = preferredSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const featured = preferred.length === 3 ? preferred : products.slice(0, 3);

  return (
    <>
      <HeroSection slides={heroSlides} />
      <CoreServicesSection featuredProducts={featured} />
      <WhyICTechSection />
      <ApplicationsSection />
      <TechBlogPreviewSection posts={blogPosts.slice(0, 3)} />
      <ProcessAndCTASection />
    </>
  );
}
