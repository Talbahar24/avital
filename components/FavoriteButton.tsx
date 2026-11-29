"use client";

import { type FavoriteItem, useFavorites } from "./FavoritesProvider";
import { HeartIcon } from "./Icons";

export function FavoriteButton({ item, className = "fav-btn" }: { item: FavoriteItem; className?: string }) {
  const { has, toggle } = useFavorites();
  const active = has(item.slug);

  return (
    <button
      type="button"
      className={active ? `${className} is-active` : className}
      aria-label={active ? "הסרה מהמועדפים" : "הוספה למועדפים"}
      aria-pressed={active}
      onClick={() => toggle(item)}
    >
      <HeartIcon />
    </button>
  );
}
