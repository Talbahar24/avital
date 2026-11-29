import Link from "next/link";
import { HeroWomen } from "@/components/HeroWomen";
import { InstagramFeed } from "@/components/InstagramFeed";
import { ProductGrid } from "@/components/ProductCard";
import { TrustBar } from "@/components/TrustBar";
import { CATEGORIES, SITE } from "@/lib/constants";
import { getInstagramPosts, instagramUsername } from "@/lib/instagram";
import { getCatalogProducts } from "@/lib/products";

const categoryImages: Record<string, string> = {
  rings: "/images/brand/product-placeholder.png",
  earrings: "/images/brand/product-placeholder.png",
  necklaces: "/images/brand/product-placeholder.png",
  bracelets: "/images/brand/product-placeholder.png",
};

export default async function HomePage() {
  const [featured, instagram] = await Promise.all([
    getCatalogProducts({ featured: true }),
    getInstagramPosts(instagramUsername(SITE.instagram)).catch(() => []),
  ]);
  const picks = featured.slice(0, 8);

  return (
    <>
      <section className="hero hero-home" id="top">
        <div className="hero-home-grid wrap">
          <HeroWomen />
          <div className="hero-copy">
            <h1>
              JEWELLERY
              <br />
              AS ART
            </h1>
            <span className="hero-rule" aria-hidden="true" />
            <p className="lead">תכשיטים כאמנות. נוכחות, אמירה ואופי.</p>
            <div className="btn-row">
              <Link className="btn-ghost" href="/shop">
                לצפייה בקולקציות
              </Link>
              <Link className="btn-ghost" href="/workshops">
                לתיאום סדנה
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <div>
            <p className="script">תכשיטים עם אופי, כל אחד עם נוכחות משלו</p>
            <h2>התכשיטים שלנו</h2>
          </div>
        </div>
        <div className="cat-grid">
          {CATEGORIES.map((cat) => (
            <Link key={cat.slug} className="cat-card" href={`/shop/${cat.slug}`}>
              <img src={categoryImages[cat.slug]} alt="" />
              <span>{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <div>
            <p className="script">הפריטים האהובים עלינו, שפשוט אי אפשר להתעלם מהם</p>
            <h2>הנבחרים של הסטודיו</h2>
          </div>
          <Link className="more-link" href="/shop">
            לחנות הסטודיו
          </Link>
        </div>
        <ProductGrid products={picks} />
      </section>

      <section className="section wrap">
        <div className="workshop-home">
          <div>
            <p className="script">גם ליצור ביחד</p>
            <h2>סדנאות</h2>
            <p className="lead">
              חוויה שמחברת יצירה, כוונה וידיים. ארבעה שלבים: היכרות, בחירה, יצירה, אריזה.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/workshops">
                לתיאום סדנה
              </Link>
            </div>
          </div>
          <ol className="torn-cards">
            <li>
              <b>1</b>
              <h3>היכרות</h3>
              <p>היכרות עם הסטודיו, החומרים והתהליך.</p>
            </li>
            <li>
              <b>2</b>
              <h3>בחירה</h3>
              <p>כל משתתפת בוחרת כיוון עיצובי עם כוונה אישית.</p>
            </li>
            <li>
              <b>3</b>
              <h3>יצירה</h3>
              <p>עיצוב התכשיט בידיים, עם ליווי צמוד.</p>
            </li>
            <li>
              <b>4</b>
              <h3>אריזה</h3>
              <p>מזכרת שנשארת על הגוף, לא במגירה.</p>
            </li>
          </ol>
        </div>
      </section>

      {instagram.length > 0 ? (
        <section className="section wrap ig-section" aria-label="Shop our Instagram">
          <div className="ig-head">
            <h2>
              <a href={SITE.instagram} target="_blank" rel="noreferrer">
                Shop our Instagram
              </a>
            </h2>
          </div>
          <InstagramFeed posts={instagram} />
        </section>
      ) : null}

      <TrustBar />
    </>
  );
}
