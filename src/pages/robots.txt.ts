import type { APIContext } from "astro";
import { SITE } from "../consts";

export function GET(context: APIContext) {
  const site = context.site ?? new URL(SITE.url);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap-index.xml", site)}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
