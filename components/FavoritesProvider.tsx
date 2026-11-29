"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type FavoriteItem = {
  slug: string;
  name: string;
  priceAgorot: number;
  image: string;
};

type FavoritesContextValue = {
  items: FavoriteItem[];
  count: number;
  ready: boolean;
  has: (slug: string) => boolean;
  toggle: (item: FavoriteItem) => void;
  remove: (slug: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);
const KEY = "avital-favorites";

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<FavoriteItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const has = useCallback((slug: string) => items.some((item) => item.slug === slug), [items]);
  const remove = useCallback((slug: string) => setItems((cur) => cur.filter((item) => item.slug !== slug)), []);
  const toggle = useCallback(
    (item: FavoriteItem) =>
      setItems((cur) => (cur.some((i) => i.slug === item.slug) ? cur.filter((i) => i.slug !== item.slug) : [item, ...cur])),
    [],
  );

  const value = useMemo(
    () => ({ items, count: items.length, ready, has, toggle, remove }),
    [items, ready, has, toggle, remove],
  );
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used inside FavoritesProvider");
  return ctx;
}
