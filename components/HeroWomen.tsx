"use client";

import { useEffect, useState } from "react";
import { HERO_WOMEN } from "@/lib/hero-women";

const INTERVAL_MS = 5_000;

export function HeroWomen() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIndex(Math.floor(Math.random() * HERO_WOMEN.length));
    setReady(true);
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_WOMEN.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="hero-women" aria-hidden={!ready}>
      {HERO_WOMEN.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className={i === index ? "is-active" : undefined}
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}
    </div>
  );
}
