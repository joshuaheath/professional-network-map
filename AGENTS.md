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

- **PRD.** `docs/PRD.md` is the product source of truth (data model, validation rules, pages, acceptance criteria); read it before building a feature. Why: the owner builds the app step by step against it.
- **Sign-in pages.** Sign-in lives at `/login` and `/register` (not `/auth`), email and password only. Why: the PRD names these paths.
- **Protected pages.** Every signed-in page is a file under `src/routes/_authenticated/`; `route.tsx` there holds the only session gate and the navbar layout. The signed-in home is `/dashboard`. Why: one gate, no per-page checks.
- **Roles.** Roles live in `public.user_roles` and are checked with `has_role()`; never on `profiles`. Why: prevents privilege escalation.
- **Form validation.** Zod schemas live in `src/lib/validation/` and follow the PRD "Validation Rules"; forms show errors inline and disable submit while saving. Why: one place per rule, tested in `src/test/`.
- **Cluster colours.** Cluster colours are data from `skill_clusters.color`; `src/lib/clusters.ts` mirrors the seed only for the public landing illustration. Why: admins will edit clusters later.
- **Styling.** Use the tokens and the `glass-panel` utility in `src/styles.css` (light-blue gradient, thin dark `ink` borders on nodes); light theme only for now.
