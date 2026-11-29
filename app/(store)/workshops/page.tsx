import Link from "next/link";
import { WorkshopForm } from "@/components/WorkshopForm";
import { SITE } from "@/lib/constants";
import { whatsappLink } from "@/lib/format";

export const metadata = { title: "סדנאות" };

const AUDIENCES = [
  { title: "סדנאות מותאמות אישית", line: "קבוצות ופרטיות" },
  { title: "הורים וילדים", line: "יצירה משותפת" },
  { title: "ימי הולדת וחגיגות", line: "רגע שנשאר" },
  { title: "מסיבות רווקות", line: "ערב בנות" },
  { title: "ערב חברות", line: "חיבור ויצירה" },
];

const STEPS = [
  {
    n: "1",
    title: "פתיחה במסר אישי",
    text: "פתיחת קלפי מסרים, כוונה והתחברות להשראה וחיבור אישי ושיחה משותפת.",
    image: "/images/workshops/step-1.png",
  },
  {
    n: "2",
    title: "מגלות את אבני החן",
    text: "היכרות עם עולם אבני החן, התכונות והמשמעויות שלהן, ובחירת האבן שמתאימה אלייך ולמה שאת רוצה להכניס לחיים שלך.",
    image: "/images/workshops/step-2.png",
  },
  {
    n: "3",
    title: "יוצרות את הקמע",
    text: "לומדות ומייצרות בעצמך תכשיט אישי — שרשרת, צמיד, עגילים או עיצוב אחר, בליווי והדרכה אישית.",
    image: "/images/workshops/step-3.png",
  },
  {
    n: "4",
    title: "יוצאות עם תכשיט ומזכרת אישית",
    text: "התכשיט שיצרת בעצמך, באריזה אישית ויפה, יחד עם כרטיס מסר על האבן והמשמעות שלה.",
    image: "/images/workshops/step-4.png",
  },
];

const INCLUDES = [
  "הנחיה אישית של אביטל לאורך כל המפגש",
  "בחירת חומרים וסגנון לכל משתתפת",
  "יצירת תכשיט בידיים",
  "כלים וחומרים מהסטודיו",
  "אריזה ממותגת לסיום",
  "אווירה חמה ומקרבת",
  "אפשרות להתאמה לפי סוג האירוע",
];

const MATERIALS = [
  { label: "נירוסטה", tone: "#8a8a8a" },
  { label: "כסף 925", tone: "#c5c5c5" },
  { label: "ציפוי זהב", tone: "#d4af37" },
  { label: "גולדפילד", tone: "#c9a227" },
];

const DETAILS = [
  { label: "משך", value: "כ־3 שעות" },
  { label: "מינימום", value: "10 משתתפות" },
  { label: "גודל אידיאלי", value: "10–15" },
  { label: "תשלום", value: "תיאום מראש" },
];

const FAQS = [
  {
    q: "למי מתאימה הסדנה?",
    a: "לערבי בנות, ימי הולדת, מסיבות רווקות, הורים וילדים, וקבוצות פרטיות שרוצות ליצור ביחד.",
  },
  {
    q: "צריך ניסיון קודם?",
    a: "לא. מגיעים בלי ידע מוקדם — הליווי צמוד והקצב מותאם לקבוצה.",
  },
  {
    q: "איפה זה קורה?",
    a: "אפשר אצלכן בבית / באולם, או בסטודיו — לפי מה שנוח לקבוצה.",
  },
  {
    q: "מה יוצאים איתו?",
    a: "תכשיט אישי שנולד במפגש, באריזה של הסטודיו.",
  },
  {
    q: "איך מתאמים?",
    a: "משאירים פרטים בטופס למטה, או כותבים בוואטסאפ — וחוזרים עם הצעה לתאריך.",
  },
];

export default function WorkshopsPage() {
  return (
    <div className="ws-page">
      <section className="ws-hero wrap">
        <div className="ws-hero-copy">
          <p className="script">סדנה ליצירת קמע אישי</p>
          <h1>
            מפגש של יצירה,
            <br />
            כוונה ונוכחות
          </h1>
          <p className="lead">
            חוויה מקרבת שמשלבת יצירה בידיים, בחירה אישית ואווירה חמה — ויוצאים עם תכשיט שנולד במפגש.
          </p>
          <a className="btn" href="#contact">
            <span className="ws-dot" aria-hidden="true" />
            בואי להזמין סדנה
          </a>
        </div>
        <div className="ws-hero-visual" aria-hidden="true">
          <img src="/images/hero-women/06.png?v=4" alt="" />
        </div>
      </section>

      <section className="ws-audiences wrap" aria-label="למי מתאימה הסדנה">
        {AUDIENCES.map((item) => (
          <div key={item.title} className="ws-audience">
            <strong>{item.title}</strong>
            <span>{item.line}</span>
          </div>
        ))}
      </section>

      <section className="ws-steps wrap">
        <h2>איך זה עובד?</h2>
        <ol className="ws-steps-grid">
          {STEPS.map((step) => (
            <li key={step.n}>
              <div className="ws-step-art">
                <img src={step.image} alt="" />
                <span className="ws-step-n">{step.n}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ws-details wrap">
        <div className="ws-details-visual" aria-hidden="true">
          <img src="/images/hero-women/13.png?v=4" alt="" />
        </div>
        <div className="ws-details-main">
          <div>
            <h2>מה כולל הסדנה?</h2>
            <ul className="ws-checks">
              {INCLUDES.map((item) => (
                <li key={item}>
                  <span className="ws-check" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>איפה נפגשים?</h2>
            <div className="ws-places">
              <div>
                <strong>אצלכן</strong>
                <p>בית, אולם או חלל של האירוע — מגיעה אליכן.</p>
              </div>
              <div>
                <strong>בסטודיו</strong>
                <p>מפגש אינטימי במרחב של אביטל.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="ws-details-side">
          <div>
            <h2>אפשרויות חומרים</h2>
            <div className="ws-materials">
              {MATERIALS.map((item) => (
                <div key={item.label} className="ws-material">
                  <span style={{ background: item.tone }} aria-hidden="true" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2>פרטים חשובים</h2>
            <dl className="ws-facts">
              {DETAILS.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="ws-bottom wrap">
        <div>
          <h2>שאלות נפוצות</h2>
          <div className="ws-faq">
            {FAQS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
        <div>
          <h2>קצת עלי</h2>
          <p className="lead">
            אני אביטל. בסדנאות אני מלווה אתכן ליצור תכשיט אישי — בלי לחץ, עם נוכחות, אמירה ואופי.
          </p>
          <Link className="more-link" href="/about">
            עוד על הסטודיו
          </Link>
        </div>
        <div className="ws-cta-card">
          <h2>רוצה לתכנן ערב בנות מיוחד?</h2>
          <p>כתבי לי בוואטסאפ ונבנה יחד את המפגש המתאים לקבוצה שלכן.</p>
          <a className="btn" href={whatsappLink("היי אביטל, אשמח לדבר על סדנה")}>
            <span className="ws-dot" aria-hidden="true" />
            בואי נדבר על סדנה
          </a>
          <p className="ws-phone">{SITE.phone}</p>
        </div>
      </section>

      <section className="ws-form section wrap" id="contact">
        <div className="section-head">
          <div>
            <p className="script">יצירת קשר</p>
            <h2>לתאום סדנה והשארת פרטים</h2>
          </div>
        </div>
        <WorkshopForm />
      </section>
    </div>
  );
}
