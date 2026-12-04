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

## Imported site (shortical.com)

- Imported pages stay as markup in their own route file under `src/routes/`; do not split a page across files. Why: the importer re-adds pages by route and expects that layout.
- Controls the import ships as plain buttons (header and menu navigation, phone menu, cookie notice) are wired in `src/hooks/use-imported-site-controls.ts`; stateful sections are rebuilt as components in `src/components/` (e.g. `HeroCarousel`). Why: one place for behavior instead of handlers scattered through generated markup.
- Imported media lives in `public/site-assets/`. Why: matches the paths the importer writes.
- Use Tailwind v4 names (`bg-linear-to-*`) in imported markup. Why: v3 gradient classes render nothing here.

## Drama catalogue and detail page

- The catalogue lives in `src/lib/dramas.server.ts` and is read only through `getDramaPage` in `src/lib/dramas.functions.ts`. Why: keeps the whole list out of the browser bundle; move it to a database table once it grows or episodes get video sources.
- `src/routes/drama.$slug.tsx` is hand-built (not imported markup) and uses `SiteHeader`/`SiteFooter` plus the `ink-*` and `primary` tokens in `src/styles.css`. Why: imported pages carry their own captured CSS, which is absent here.
- Video playback plugs into `src/components/DramaWatchPanel.tsx`. Why: one seam for the player once a licensed source exists.
- The streaming provider's address comes only from the `DRAMA_UPSTREAM_URL` secret, and a drama is looked up there only by its own `sourceId`; never hard-code provider hosts. Why: playback must come from a source the owner has licensed.
- Imported cards reach the detail page through `use-imported-site-controls.ts` (Play buttons and `/drama/` links). Why: imported markup stays untouched.

