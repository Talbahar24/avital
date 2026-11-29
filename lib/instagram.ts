import { unstable_cache } from "next/cache";

export type IgPost = {
  id: string;
  image: string;
  caption: string;
  takenAt: number;
  kind: "image" | "video" | "carousel";
  permalink: string;
};

const PINNED_POSTS = [
  "https://www.instagram.com/p/DI87JpIofBh/?img_index=1",
  "https://www.instagram.com/p/DfkSz8wgCzl/?img_index=1",
  "https://www.instagram.com/p/DF475GvIG4O/",
];

export function instagramUsername(profileUrl: string) {
  const match = profileUrl.match(/instagram\.com\/([^/?#]+)/i);
  const name = match?.[1] ?? "av_jewelrystudio";
  return name.replace(/^@/, "");
}

function str(value: unknown) {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function imageFrom(node: Record<string, unknown>) {
  const versions = node.image_versions2 as { candidates?: { url?: string; width?: number }[] } | undefined;
  const candidates = (versions?.candidates ?? []).filter((item) => item.url);
  if (candidates.length) {
    const sorted = [...candidates].sort((a, b) => (b.width ?? 0) - (a.width ?? 0));
    return (sorted.find((item) => (item.width ?? 0) <= 1080) ?? sorted[0]).url ?? null;
  }
  return str(node.display_uri) || str(node.display_url) || str(node.thumbnail_src);
}

function captionOf(node: Record<string, unknown>) {
  const caption = node.caption;
  if (typeof caption === "string") return caption;
  let text = "";
  if (caption && typeof caption === "object" && typeof (caption as { text?: unknown }).text === "string") {
    text = (caption as { text: string }).text;
  } else {
    const edges = (node.edge_media_to_caption as { edges?: { node?: { text?: string } }[] } | undefined)?.edges;
    text = edges?.[0]?.node?.text ?? "";
  }
  return text.replace(/[\u2066-\u2069\u202a-\u202e]/g, "");
}

function takenFrom(node: Record<string, unknown>) {
  const taken = node.taken_at ?? node.taken_at_timestamp;
  if (typeof taken === "number") return taken;
  const alt = str(node.accessibility_caption);
  const match = alt?.match(/on ([A-Z][a-z]+ \d{1,2}, \d{4})/);
  if (!match) return 0;
  const ms = Date.parse(match[1]);
  return Number.isFinite(ms) ? Math.floor(ms / 1000) : 0;
}

function kindOf(node: Record<string, unknown>): IgPost["kind"] {
  const count = node.carousel_media_count;
  if (
    node.media_type === 8 ||
    Array.isArray(node.carousel_media) ||
    (typeof count === "number" && count > 1)
  ) {
    return "carousel";
  }
  if (node.media_type === 2 || node.product_type === "clips" || node.product_type === "igtv" || Array.isArray(node.video_versions)) {
    return "video";
  }
  return "image";
}

function shortcodeOf(url: string) {
  return url.match(/instagram\.com\/(?:p|reel)\/([^/?#]+)/i)?.[1] ?? null;
}

function slideIndex(url: string) {
  const value = Number(new URL(url).searchParams.get("img_index"));
  return Number.isFinite(value) && value > 0 ? value : 1;
}

function findNode(value: unknown, code: string): Record<string, unknown> | null {
  if (!value || typeof value !== "object") return null;
  if (!Array.isArray(value)) {
    const node = value as Record<string, unknown>;
    if (node.code === code && imageFrom(node)) return node;
  }
  for (const child of Object.values(value)) {
    const found = findNode(child, code);
    if (found) return found;
  }
  return null;
}

async function fetchNode(code: string) {
  const res = await fetch(`https://www.instagram.com/p/${code}/`, {
    headers: { Accept: "text/html", "User-Agent": "Mozilla/5.0" },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  if (!res?.ok) return null;
  const html = await res.text();
  const re = /<script type="application\/json"[^>]*>([\s\S]*?)<\/script>/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) {
    if (!match[1].includes(code)) continue;
    try {
      const node = findNode(JSON.parse(match[1]), code);
      if (node) return node;
    } catch {
      /* Unrelated JSON blocks on the post page. */
    }
  }
  return null;
}

function postFromNode(url: string, node: Record<string, unknown>): IgPost | null {
  const code = shortcodeOf(url);
  if (!code) return null;
  const slides = node.carousel_media;
  const slide = Array.isArray(slides) ? (slides[slideIndex(url) - 1] as Record<string, unknown> | undefined) : undefined;
  const image = (slide && imageFrom(slide)) || imageFrom(node);
  if (!image) return null;
  return {
    id: `${str(node.pk) || code}-${slideIndex(url)}`,
    image,
    caption: captionOf(node).trim(),
    takenAt: takenFrom(node),
    kind: kindOf(node),
    permalink: url,
  };
}

async function loadPinnedPosts() {
  const codes = [...new Set(PINNED_POSTS.map((url) => shortcodeOf(url)).filter((code): code is string => !!code))];
  const nodes = await Promise.all(codes.map(async (code) => [code, await fetchNode(code)] as const));
  const byCode = new Map(nodes);
  const posts = PINNED_POSTS.map((url) => {
    const node = byCode.get(shortcodeOf(url) ?? "");
    return node ? postFromNode(url, node) : null;
  }).filter((post): post is IgPost => post !== null);
  if (posts.length !== PINNED_POSTS.length) throw new Error("Instagram posts incomplete");
  return posts;
}

export function getInstagramPosts(_username?: string) {
  return unstable_cache(loadPinnedPosts, ["instagram-feed", "pinned-3"], { revalidate: 1800 })();
}
