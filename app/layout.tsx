import type { Metadata } from "next";
import { CartProvider } from "@/components/CartProvider";
import { FavoritesProvider } from "@/components/FavoritesProvider";
import { SITE } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | תכשיטים בעבודת יד`,
    template: `%s | ${SITE.name}`,
  },
  description: "תכשיטים בעבודת יד.",
  icons: {
    icon: [{ url: "/images/brand/logo.png", type: "image/png" }],
    shortcut: ["/images/brand/logo.png"],
    apple: [{ url: "/images/brand/logo.png" }],
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000"),
  ),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <a className="skip" href="#main">
          דילוג לתוכן
        </a>
        <CartProvider>
          <FavoritesProvider>{children}</FavoritesProvider>
        </CartProvider>
      </body>
    </html>
  );
}
