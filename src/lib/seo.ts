import type { Metadata } from "next";
import type { Product } from "@/data/products";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ictech.co.kr"
).replace(/\/+$/, "");

export const SITE_NAME = "(주)아이씨테크";
export const DEFAULT_OG_IMAGE = "/images/ICT_CI_NV_symbol1.png";

export const CORE_SEO_KEYWORDS = [
  "산업용 컴퓨터",
  "산업용 메인보드",
  "산업용 PC",
  "임베디드 PC",
  "팬리스 산업용 컴퓨터",
  "IEI 산업용 메인보드",
  "PICMG",
  "랙마운트 IPC",
  "아이씨테크",
  "ICTech",
];

export function toAbsoluteUrl(pathOrUrl?: string): string {
  if (!pathOrUrl) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image,
  type = "website",
}: PageMetadataInput): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const ogImage = toAbsoluteUrl(image);

  return {
    title,
    description,
    keywords: Array.from(new Set([...keywords, ...CORE_SEO_KEYWORDS])),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type,
      locale: "ko_KR",
      url: toAbsoluteUrl(canonicalPath),
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
  };
}

export function buildProductMetadata(
  product: Product,
  options?: {
    title?: string;
    description?: string;
    image?: string;
  }
): Metadata {
  const title =
    options?.title ??
    `${product.modelCode} ${product.name} | ${product.categoryLabel} | ${SITE_NAME}`;
  const description = options?.description ?? product.summary;
  const image = options?.image ?? product.imageUrl ?? DEFAULT_OG_IMAGE;

  return buildPageMetadata({
    title,
    description,
    path: `/products/${product.slug}`,
    keywords: [
      product.modelCode,
      product.name,
      product.categoryLabel,
      ...(product.filterTags ?? []),
    ],
    image,
    type: "website",
  });
}

export function buildProductJsonLd(product: Product, overrideImage?: string) {
  const imageUrl = toAbsoluteUrl(overrideImage ?? product.imageUrl);
  const brandName = product.manufacturer?.trim() || "IEI Integration Corp.";
  const productUrl = `${SITE_URL}/products/${product.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.modelCode} ${product.name}`,
    sku: product.modelCode,
    mpn: product.modelCode,
    description: product.summary,
    category: product.categoryLabel,
    image: [imageUrl],
    url: productUrl,
    brand: {
      "@type": "Brand",
      name: brandName,
    },
    manufacturer: {
      "@type": "Organization",
      name: brandName,
    },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/contact?product=${encodeURIComponent(product.slug)}`,
      priceCurrency: "KRW",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
    },
    additionalProperty: (product.specs ?? []).slice(0, 10).map((spec) => ({
      "@type": "PropertyValue",
      name: spec.label,
      value: spec.value,
    })),
  };
}
