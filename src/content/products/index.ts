import { izzydayProduct } from './izzyday';
import { speakeysProduct } from './speakeys';
import { talentpilotProduct } from './talentpilot';
import { sampleSubcontractorProduct } from './sample-product';
import type { AnyProductConfig } from './types';

export const PRODUCTS_BY_SLUG: Record<string, AnyProductConfig> = {
  [izzydayProduct.slug]: izzydayProduct,
  [speakeysProduct.slug]: speakeysProduct,
  [talentpilotProduct.slug]: talentpilotProduct,
  [sampleSubcontractorProduct.slug]: sampleSubcontractorProduct,
};

export function getProductBySlug(slug: string): AnyProductConfig | null {
  return Object.hasOwn(PRODUCTS_BY_SLUG, slug) ? PRODUCTS_BY_SLUG[slug] : null;
}

export function getAllProducts(options?: { includeNoindex?: boolean }): AnyProductConfig[] {
  const all = Object.values(PRODUCTS_BY_SLUG);
  if (options?.includeNoindex) return all;
  return all.filter((p) => !p.noindex);
}

export * from './types';
export { izzydayProduct, DEMO_BOOKING_URL } from './izzyday';
export { speakeysProduct } from './speakeys';
export { talentpilotProduct } from './talentpilot';
