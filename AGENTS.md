<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Site shell and brand

- Keep site verification metadata and the Ahrefs analytics script in the root head. Why: they must appear on every page without duplication during navigation.
- Brand name, URL and tagline come from `src/lib/site.ts`; header, footer, search box and page wrapper from `src/components/SiteHeader.tsx`. Why: one place to rebrand, and every page shares the same navigation.
- No captured CSS from the imported site remains; every page is styled with Tailwind classes and the `ink-*` and `primary` tokens in `src/styles.css`. Why: unlayered captured CSS overrode Tailwind utilities in shared components.
- Use Tailwind v4 names (`bg-linear-to-*`). Why: v3 gradient classes render nothing here.
- Use `src/lib/share.ts` for drama sharing with public site URLs and native, clipboard, then manual-link fallbacks. Why: embedded previews may deny sharing permissions and preview URLs must not be distributed.

## Drama data

- No drama, genre, episode or stream address is stored in the app: everything is fetched from the owner's backend in `src/lib/dramas.server.ts` (base URL overridable with `DRAMA_UPSTREAM_URL`) and reaches pages only through `src/lib/dramas.functions.ts` and `src/lib/drama-queries.ts`. Why: the backend is the single source of truth, so a drama it drops must disappear here too.
- A drama's page address ends in its backend id (`<title>-<id>`); an address without one is not found. Why: the id is the only stable key the backend offers.
- An episode is playable only when the backend's chapter list gives it a stream address; never fall back to the backend's `/api/stream` redirect. Why: that redirect returns episode 1 for every episode.
- Search asks the backend first; when it returns nothing, `src/lib/drama-search.ts` ranks the backend's listings (plus the listings of genres the search names) with typo tolerance and related-word groups. Why: the backend's search endpoint currently returns nothing.
- Page copy and titles claim only what the catalogue holds; keywords for content the backend does not list are not targeted. Why: misleading pages lose visitors and rankings.
- `/sitemap.xml` is built per request from the backend in `src/routes/sitemap[.]xml.tsx`; search-result pages are `noindex`. Why: search engines should list only dramas and genres that exist.
- Video playback lives in `src/components/DramaWatchPanel.tsx`. Why: one seam for the player.
- Catalogue copy and category-link resolution use `src/lib/catalogue-seo.ts` and `src/components/CatalogueLinks.tsx`; category links must resolve real backend IDs. Why: useful cross-links without invented collections or duplicated editorial logic.
- Resolve homepage data before SSR head generation and preload only its first featured poster; mount images only for visible carousel slides. Why: early main-image discovery without downloading hidden posters.
- Coalesce concurrent catalogue reads and dynamically load the HLS engine only for started HLS playback. Why: avoid duplicate upstream requests and unnecessary initial JavaScript.
- Return an uncached 503 when sitemap sources fail, and omit lastmod without authoritative per-page dates. Why: crawlers must not mistake an incomplete catalogue for removed pages.
- Share unavailable-page recovery through `src/components/UnavailablePage.tsx`, using only current backend listings for suggestions and preserving not-found responses. Why: obsolete links guide visitors to real content without becoming false successful pages.
