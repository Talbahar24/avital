const ALLOWED = /(^|\.)cdninstagram\.com$|(^|\.)fbcdn\.net$/;

export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("u");
  if (!raw) return new Response("Missing image", { status: 400 });

  let target: URL;
  try {
    target = new URL(raw);
  } catch {
    return new Response("Bad image", { status: 400 });
  }
  if (target.protocol !== "https:" || !ALLOWED.test(target.hostname)) {
    return new Response("Blocked image", { status: 400 });
  }

  const upstream = await fetch(target, {
    headers: { Accept: "image/avif,image/webp,image/*,*/*", "User-Agent": "Mozilla/5.0" },
    next: { revalidate: 3600 },
  });
  if (!upstream.ok || !upstream.body) return new Response("Image unavailable", { status: 502 });

  let finalHost = target.hostname;
  try {
    finalHost = new URL(upstream.url).hostname;
  } catch {
    /* keep the requested host */
  }
  if (!ALLOWED.test(finalHost)) return new Response("Blocked image", { status: 400 });

  const type = upstream.headers.get("content-type") ?? "image/jpeg";
  if (!type.startsWith("image/")) return new Response("Not an image", { status: 502 });

  return new Response(upstream.body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
