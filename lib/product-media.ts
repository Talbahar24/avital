/** Temporary: all jewelry product photos show the brand mark until real photos are ready. */
export const USE_PRODUCT_PLACEHOLDER = true;
export const PRODUCT_PLACEHOLDER = "/images/brand/product-placeholder.png";

type ProductImage = { path: string; alt: string; isPrimary: boolean };

export function resolveProductImages(images: ProductImage[]): ProductImage[] {
  if (!USE_PRODUCT_PLACEHOLDER) return images;
  return [{ path: PRODUCT_PLACEHOLDER, alt: "Avital Vatnik Jewellery Studio", isPrimary: true }];
}

export function primaryImage(product: { images: ProductImage[] }) {
  const images = resolveProductImages(product.images);
  return images.find((img) => img.isPrimary) ?? images[0] ?? null;
}

export function isPurchasable(product: { status: string; stockQty: number }) {
  return product.status === "active" && product.stockQty > 0;
}
