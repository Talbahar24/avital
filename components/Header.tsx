"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { useFavorites } from "./FavoritesProvider";
import { CartIcon, HeartIcon, SearchIcon } from "./Icons";
import { SearchPanel } from "./SearchPanel";

const NAV_START = [
  { href: "/about", label: "עלי" },
  { href: "/contact", label: "צור קשר" },
] as const;

const NAV_END = [
  { href: "/shop", label: "חנות הסטודיו" },
  { href: "/workshops", label: "סדנאות" },
] as const;

const MOBILE_NAV = [
  ...NAV_END,
  { href: "/shop/rings", label: "טבעות" },
  { href: "/shop/earrings", label: "עגילים" },
  { href: "/shop/necklaces", label: "שרשראות" },
  { href: "/shop/bracelets", label: "צמידים" },
  ...NAV_START,
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/shop") return pathname === "/shop" || pathname.startsWith("/shop/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const { count, setOpen } = useCart();
  const { count: favCount } = useFavorites();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-bar">
        <div className="header-inner">
          <div className="header-actions">
            <button className="icon-btn" type="button" aria-label="חיפוש" onClick={() => setSearchOpen(true)}>
              <SearchIcon />
            </button>
            <Link className="icon-btn" href="/favorites" aria-label="מועדפים">
              <HeartIcon />
              {favCount > 0 ? <span className="cart-count">{favCount}</span> : null}
            </Link>
            <button className="icon-btn" type="button" aria-label="סל קניות" onClick={() => setOpen(true)}>
              <CartIcon />
              {count > 0 ? <span className="cart-count">{count}</span> : null}
            </button>
          </div>

          <nav className="site-nav site-nav-start" aria-label="ניווט משני">
            {NAV_START.map((item) => (
              <Link key={item.href} href={item.href} className={isActive(pathname, item.href) ? "active" : ""}>
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/" className="logo" aria-label="Avital Vatnik Jewellery Studio — דף הבית">
            <img src="/images/brand/logo-crop.png" alt="Avital Vatnik Jewellery Studio" />
          </Link>

          <nav className="site-nav site-nav-end" aria-label="ניווט ראשי">
            {NAV_END.map((item) => (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                className={isActive(pathname, item.href) ? "active" : ""}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            className="burger"
            type="button"
            aria-label="תפריט"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          />
        </div>

        <nav id="nav" className={menuOpen ? "site-nav-mobile open" : "site-nav-mobile"} aria-label="תפריט מלא">
          {MOBILE_NAV.map((item) => (
            <Link
              key={`${item.href}-${item.label}`}
              href={item.href}
              className={isActive(pathname, item.href) ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      {searchOpen ? <SearchPanel onClose={() => setSearchOpen(false)} /> : null}
    </header>
  );
}
