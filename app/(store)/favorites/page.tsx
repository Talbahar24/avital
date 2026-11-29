"use client";

import Link from "next/link";
import { useFavorites } from "@/components/FavoritesProvider";
import { formatPrice } from "@/lib/format";

export default function FavoritesPage() {
  const { items, ready, remove } = useFavorites();

  return (
    <section className="section wrap">
      <div className="section-head">
        <div>
          <p className="script">מה שנגע בלב</p>
          <h2>המועדפים שלי</h2>
        </div>
        {items.length ? <span>{items.length} פריטים</span> : null}
      </div>

      {!ready ? null : items.length === 0 ? (
        <div className="fav-empty">
          <p className="lead">עוד לא שמרת תכשיטים. לחצי על הלב בכל תכשיט כדי לשמור אותו כאן.</p>
          <Link className="btn-ghost" href="/shop">
            ← לצפייה בקולקציות
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {items.map((item) => (
            <div key={item.slug} className="product-card-wrap">
              <Link className="product-card" href={`/product/${item.slug}`}>
                <div className="thumb">
                  <img src={item.image} alt={item.name} />
                </div>
                <h3>{item.name}</h3>
                <div className="price">{formatPrice(item.priceAgorot)}</div>
              </Link>
              <button type="button" className="fav-remove" onClick={() => remove(item.slug)}>
                הסרה
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
