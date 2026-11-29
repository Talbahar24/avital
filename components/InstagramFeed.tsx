"use client";

import { useEffect, useState } from "react";
import type { IgPost } from "@/lib/instagram";

function imageSrc(url: string) {
  return `/api/ig-image?u=${encodeURIComponent(url)}`;
}

function formatDate(takenAt: number) {
  if (!takenAt) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(takenAt * 1000));
}

function Badge({ kind }: { kind: IgPost["kind"] }) {
  if (kind === "image") return null;
  return (
    <span className="ig-badge" aria-hidden="true">
      {kind === "video" ? (
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path fill="#fff" d="M8 5.5v13l11-6.5z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path fill="#fff" d="M8 3h13v13h-2V5H8z" />
          <path fill="none" stroke="#fff" strokeWidth="2" d="M3 7h13v13H3z" />
        </svg>
      )}
    </span>
  );
}

export function InstagramFeed({ posts }: { posts: IgPost[] }) {
  const [open, setOpen] = useState<IgPost | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const side = Math.max(1, Math.ceil((posts.length - 1) / 2));
  const mosaic = posts.length === 5 || posts.length === 7;

  return (
    <>
      <div
        className={mosaic ? "ig-grid" : "ig-grid ig-grid-plain"}
        style={
          mosaic
            ? {
                gridTemplateColumns: `1.42fr repeat(${side}, 1fr)`,
                aspectRatio: `${(1.42 + side).toFixed(2)} / 2`,
              }
            : { gridTemplateColumns: `repeat(${posts.length}, 1fr)` }
        }
      >
        {posts.map((post) => (
          <button key={post.id} type="button" className="ig-tile" onClick={() => setOpen(post)}>
            <img src={imageSrc(post.image)} alt={post.caption || "פוסט מאינסטגרם"} />
            <Badge kind={post.kind} />
            <span className="ig-overlay">
              {post.caption ? <span className="ig-caption">{post.caption}</span> : null}
              <span className="ig-date">{formatDate(post.takenAt)}</span>
            </span>
          </button>
        ))}
      </div>

      {open ? (
        <div className="ig-modal" role="presentation" onClick={() => setOpen(null)}>
          <div
            className="ig-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="פוסט מאינסטגרם"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="ig-close" onClick={() => setOpen(null)} aria-label="סגירה">
              ×
            </button>
            <div className="ig-dialog-photo">
              <img src={imageSrc(open.image)} alt="" />
            </div>
            <div className="ig-dialog-side">
              <p className="ig-dialog-caption">{open.caption}</p>
              <div className="ig-dialog-foot">
                <span>{formatDate(open.takenAt)}</span>
                <a href={open.permalink} target="_blank" rel="noreferrer">
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 4.2A4.8 4.8 0 1 0 16.8 12 4.8 4.8 0 0 0 12 7.2zm6.1-1.5a1.15 1.15 0 1 0 1.15 1.15A1.15 1.15 0 0 0 18.1 5.7zM12 9.1A2.9 2.9 0 1 1 9.1 12 2.9 2.9 0 0 1 12 9.1z"
                    />
                  </svg>
                  View on Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
