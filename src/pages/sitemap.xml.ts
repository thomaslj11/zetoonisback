import type { APIRoute } from "astro";
import { PROJECTS } from "../lib/portfolio";
import { shareImage } from "../lib/schema";
import { absoluteUrl } from "../site.config";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const GET: APIRoute = async () => {
  const entries: { path: string; images: string[] }[] = [
    { path: "/", images: await Promise.all(PROJECTS.map(async (p) => (await shareImage(p.coverImage)).src)) },
    { path: "/a-propos", images: [] },
    { path: "/mentions-legales", images: [] },
    { path: "/confidentialite", images: [] },
  ];
  for (const p of PROJECTS) {
    entries.push({ path: p.path, images: await Promise.all(p.photos.map(async (ph) => (await shareImage(ph.image)).src)) });
    for (const ph of p.photos) entries.push({ path: ph.path, images: [(await shareImage(ph.image)).src] });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries
  .map(
    (e) => `  <url>
    <loc>${esc(absoluteUrl(e.path))}</loc>${e.images.map((src) => `
    <image:image><image:loc>${esc(absoluteUrl(src))}</image:loc></image:image>`).join("")}
  </url>`,
  )
  .join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
