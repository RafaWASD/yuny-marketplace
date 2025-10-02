export type SimpleProduct = { id: number; tags?: string[] };

// Returns true if product matches selectedTags (OR semantics)
export function matchesTags(p: SimpleProduct, selectedTags: string[]): boolean {
  if (!selectedTags || selectedTags.length === 0) return true;
  const productTags = (p.tags || []).map((t) => String(t).toLowerCase().trim());
  const sel = selectedTags.map((t) => String(t).toLowerCase().trim());
  return sel.some((s) => productTags.includes(s));
}

export function filterProducts(products: SimpleProduct[], selectedTags: string[]) {
  return products.filter((p) => matchesTags(p, selectedTags));
}
