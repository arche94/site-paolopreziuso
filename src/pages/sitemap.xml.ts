import type { APIRoute } from "astro";

export const prerender = true;

const publicRoutes = ["/"];

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error("Set `site` in astro.config.mjs to build the sitemap.");

  const urls = publicRoutes
    .map((route) => `  <url><loc>${new URL(route, site).href}</loc></url>`)
    .join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(sitemap, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
