export const HERO_WOMEN = Array.from({ length: 20 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return `/images/hero-women/${n}.png?v=4`;
});
