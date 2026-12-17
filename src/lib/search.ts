import type { Product } from "@/data/catalog";

/** Remove acentos e diferenças de maiúsculas/minúsculas para comparar textos. */
export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export interface ProductFilter {
  query?: string | undefined;
  categoryId?: string | undefined;
}

/** Única lógica de pesquisa e filtro do catálogo: os dois critérios se combinam. */
export function filterProducts(products: Product[], filter: ProductFilter): Product[] {
  const terms = normalizeText(filter.query ?? "")
    .split(" ")
    .filter(Boolean);
  return products.filter((product) => {
    if (filter.categoryId && product.categoryId !== filter.categoryId) return false;
    if (terms.length === 0) return true;
    const haystack = normalizeText(`${product.name} ${product.presentation}`);
    return terms.every((term) => haystack.includes(term));
  });
}
