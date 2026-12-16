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

## Architecture

- Keep gameplay rules in `src/game/engine.ts`, level geometry in `levels.ts`, and canvas drawing in `renderer.ts` so physics remains testable without a browser.
- Carry match lives and the shared set of stable commit IDs into each level state; never reset them on advance, damage or replay. Use axis-separated 1/120-second physics substeps to preserve jump arcs at platform corners.
- The portfolio is static: keep Nitro disabled, prerender `/` and `/portfolio`, and retain trailing-slash routing so both emit HTML; persist only language, motion preference, and unlocked stages locally. Set `VITE_BASE_PATH=/jogo/` through `build:game` for production and deploy the contents of `dist/client/` into the server's `jogo/` directory.
- The first ledge on each ground segment must be reachable at walking speed. If lowering it creates an excessive gap to the next ledge, add an intermediate step and test the jump sequence with the real engine.
- Bug patrol limits come from the full supporting floor segment. Localized speech is cosmetic, rendered only during play, and must stay out of the physics engine.
- All soundtrack playback starts from an explicit user action through `src/game/audio.ts`.
- Career copy and official links live in `src/lib/content.ts` in both PT-BR and EN; Instagram stays absent until a URL is supplied.
