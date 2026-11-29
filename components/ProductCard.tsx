import Link from "next/link";
import { FavoriteButton } from "./FavoriteButton";
import { formatPrice } from "@/lib/format";
import { primaryImage } from "@/lib/product-media";

type Product = {
  slug: string;
  name: string;
  priceAgorot: number;
  compareAtAgorot: number | null;
  meaning: string;
  status: string;
  isFeatured?: boolean;
  createdAt?: Date | string;
  images: { path: string; alt: string; isPrimary: boolean }[];
};

export function ProductCard({ product, tag }: { product: Product; tag?: string }) {
  const main = primaryImage(product);
  const sold = product.status === "sold";
  const badge = tag ?? (product.compareAtAgorot ? "מבצע" : "");

  return (
    <div className="product-card-wrap">
      <Link className="product-card" href={`/product/${product.slug}`}>
        <div className="thumb">
          {main ? <img src={main.path} alt={main.alt || product.name} /> : <div style={{ aspectRatio: 1, background: "#fff" }} />}
          {badge && !sold ? <span className="tag">{badge}</span> : null}
          {sold ? <span className="sold-stamp">נמכר</span> : null}
        </div>
        <h3>{product.name}</h3>
        <div className="price">
          {product.compareAtAgorot ? <span className="compare">{formatPrice(product.compareAtAgorot)}</span> : null}
          {formatPrice(product.priceAgorot)}
        </div>
      </Link>
      <FavoriteButton
        item={{ slug: product.slug, name: product.name, priceAgorot: product.priceAgorot, image: main?.path ?? "/images/brand/logo-crop.png" }}
      />
    </div>
  );
}

export function ProductGrid({ products, tag }: { products: Product[]; tag?: string }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} tag={tag} />
      ))}
    </div>
  );
}
