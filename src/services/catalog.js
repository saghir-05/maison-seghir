import {
  categories as localCategories,
  getCategoryBySlug as getLocalCategoryBySlug,
  getCategoryById as getLocalCategoryById,
} from "../data/categories";
import {
  products as localProducts,
  getProductBySlug as getLocalProductBySlug,
  getRelatedProducts as getLocalRelatedProducts,
} from "../data/products";

async function getJson(url) {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export async function fetchCategories() {
  try {
    const json = await getJson("/api/v1/categories");
    return Array.isArray(json.data) ? json.data : localCategories;
  } catch {
    return localCategories;
  }
}

export async function fetchCategoryBySlug(slug) {
  try {
    const json = await getJson(`/api/v1/categories/${encodeURIComponent(slug)}`);
    return json.data ?? null;
  } catch {
    return getLocalCategoryBySlug(slug) ?? null;
  }
}

export async function fetchProductBySlug(slug) {
  try {
    const json = await getJson(`/api/v1/products/${encodeURIComponent(slug)}`);
    return json.data ?? null;
  } catch {
    return getLocalProductBySlug(slug) ?? null;
  }
}

export async function searchCatalog(query) {
  try {
    const json = await getJson(`/api/v1/search?q=${encodeURIComponent(query)}`);
    const data = json.data ?? {};
    return {
      products: Array.isArray(data.products) ? data.products : [],
      categories: Array.isArray(data.categories) ? data.categories : [],
    };
  } catch {
    const needle = String(query ?? "").toLocaleLowerCase().trim();
    if (!needle) return { products: [], categories: [] };
    const products = localProducts
      .filter((product) => {
        const category = getLocalCategoryById(product.categoryId);
        return [product.name, product.description, product.materials, category?.name]
          .flatMap((v) => (v && typeof v === "object" ? Object.values(v) : [v]))
          .some((v) => String(v ?? "").toLocaleLowerCase().includes(needle));
      })
      .slice(0, 8);
    const cats = localCategories
      .filter((category) =>
        [category.name, category.description, category.latin]
          .flatMap((v) => (v && typeof v === "object" ? Object.values(v) : [v]))
          .some((v) => String(v ?? "").toLocaleLowerCase().includes(needle)),
      )
      .slice(0, 6);
    return { products, categories: cats };
  }
}

export function getRelatedProductsLocal(product, limit = 4) {
  return getLocalRelatedProducts(product, limit);
}
