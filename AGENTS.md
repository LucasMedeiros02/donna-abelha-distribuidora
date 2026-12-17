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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Catalog lives only in `src/data/catalog.ts`; pages render from it and never hard-code products. Why: one place to update.
- Search and category filtering go through `filterProducts` in `src/lib/search.ts`; never reimplement per category. Why: one logic, one test.
- Every WhatsApp link is built with `whatsappUrl` from `src/lib/whatsapp.ts`, using numbers from `src/data/site.ts`. Why: correct encoding and a single source for contacts.
- Brand colors are the `--brand-*` variables in `src/styles.css`; components use tokens only. Why: official palette will replace the preliminary one.
- Pending official materials (logos, photos, company history) are slots in `src/data/media.ts` rendered through `MediaSlot`/`BrandMark`. Why: swap without touching pages.
- Shared site UI is in `src/components/site/`; site copy is pt-BR.
