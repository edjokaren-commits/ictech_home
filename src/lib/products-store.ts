import fs from "node:fs/promises";
import path from "node:path";
import { PRODUCTS, type Product } from "@/data/products";

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");

let writeQueue: Promise<void> = Promise.resolve();

async function ensureProductsFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(PRODUCTS_FILE);
  } catch {
    await atomicWriteJson(PRODUCTS_FILE, PRODUCTS);
  }
}

async function atomicWriteJson(filePath: string, data: unknown): Promise<void> {
  const run = async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf-8");
    await fs.rename(tmpPath, filePath);
  };
  writeQueue = writeQueue.then(run, run);
  return writeQueue;
}

export function sortProductsByOrder(list: Product[]): Product[] {
  return list
    .map((item, idx) => ({ item, idx }))
    .sort((a, b) => {
      const aHas = typeof a.item.sortOrder === "number" && Number.isFinite(a.item.sortOrder);
      const bHas = typeof b.item.sortOrder === "number" && Number.isFinite(b.item.sortOrder);
      if (aHas && bHas) {
        if (a.item.sortOrder !== b.item.sortOrder) {
          return (a.item.sortOrder as number) - (b.item.sortOrder as number);
        }
        return a.idx - b.idx;
      }
      if (aHas) return -1;
      if (bHas) return 1;
      return a.idx - b.idx;
    })
    .map(({ item }) => item);
}

export async function getAllProducts(): Promise<Product[]> {
  try {
    await ensureProductsFile();
    const raw = await fs.readFile(PRODUCTS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const normalized = (parsed as Product[]).map((item) =>
        item.category === "module" && item.categoryLabel === "기타 장치"
          ? { ...item, categoryLabel: "케이스 및 기타" }
          : item
      );
      return sortProductsByOrder(normalized);
    }
    return sortProductsByOrder(PRODUCTS);
  } catch {
    return sortProductsByOrder(PRODUCTS);
  }
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const list = await getAllProducts();
  return list.find((p) => p.slug === slug);
}

export async function saveAllProducts(list: Product[]): Promise<void> {
  await atomicWriteJson(PRODUCTS_FILE, list);
}

export async function addOrUpdateProduct(product: Product): Promise<Product[]> {
  const list = await getAllProducts();
  const idx = list.findIndex((p) => p.slug === product.slug);
  let next: Product[];
  if (idx >= 0) {
    next = [...list];
    next[idx] = {
      ...product,
      sortOrder: product.sortOrder ?? list[idx].sortOrder,
    };
  } else {
    next = [product, ...list];
  }
  await saveAllProducts(next);
  return sortProductsByOrder(next);
}

export async function reorderProducts(orderedSlugs: string[]): Promise<Product[]> {
  const list = await getAllProducts();
  const bySlug = new Map(list.map((p) => [p.slug, p]));
  const seen = new Set<string>();
  const reordered: Product[] = [];

  for (const slug of orderedSlugs) {
    const item = bySlug.get(slug);
    if (item && !seen.has(slug)) {
      seen.add(slug);
      reordered.push({ ...item, sortOrder: reordered.length + 1 });
    }
  }

  for (const item of list) {
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      reordered.push({ ...item, sortOrder: reordered.length + 1 });
    }
  }

  await saveAllProducts(reordered);
  return reordered;
}

export async function deleteProductBySlug(slug: string): Promise<Product[]> {
  const list = await getAllProducts();
  const next = list.filter((p) => p.slug !== slug);
  await saveAllProducts(next);
  return next;
}

export async function resetDefaultProducts(): Promise<Product[]> {
  await saveAllProducts(PRODUCTS);
  return PRODUCTS;
}
