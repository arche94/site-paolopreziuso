import type { APIRoute } from "astro";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error("Set `site` in astro.config.mjs to generate robots.txt.");

  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap.xml", site).href}\n`;
  return new Response(robots, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
