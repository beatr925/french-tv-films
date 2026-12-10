import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site";

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// The page list for search engines, built from what the backend lists right now.
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const { getCatalog, getGenres } = await import("@/lib/dramas.server");
        try {
        const [dramas, genres] = await Promise.all([getCatalog(), getGenres()]);
        const paths = [
          "/",
          "/browse",
          "/genres",
          "/sitemap",
          ...genres.map((genre) => `/browse?genre=${genre.id}`),
          ...dramas.map((drama) => `/drama/${drama.slug}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${escapeXml(`${SITE_URL}${path}`)}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
        } catch {
          // Never cache a partial sitemap as though removed entries no longer exist.
          return new Response("The catalogue is temporarily unavailable. Please retry.", {
            status: 503,
            headers: { "Content-Type": "text/plain", "Cache-Control": "no-store", "Retry-After": "60" },
          });
        }
      },
    },
  },
});
