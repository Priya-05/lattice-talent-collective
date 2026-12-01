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

## Project rules

- Shared headers, footers, heroes and CTA bands live in `src/components/site/` and the root wraps the page outlet. Why: maintain one consistent site shell.
- Contacts and primary links live in `src/lib/site.ts`; service capabilities live in `src/lib/services.ts`. Why: content stays editable and consistent across pages.
- Public forms use dedicated `/api/public/inquiry` and `/api/public/candidate` server routes with shared Zod validation, origin checks, bounded payloads, honeypots and durable rate limits before privileged writes. Why: anonymous visitors can submit without gaining read access.
- Submission tables and the resume bucket remain private with no visitor read policies; resume bytes are checked before upload. Why: personal candidate data must never be public.
- Browser-only Three.js is lazily loaded behind ClientOnly; one scroll-driven scene uses semantic CSS color tokens and cleans up its resources. Why: preserve SSR compatibility and page performance.
- Keep old published URLs as permanent redirects to the new content pages. Why: previously shared links continue working.
- Pre-bundle newly used UI dependencies in Vite optimizeDeps.include. Why: prevent duplicate React during mid-session optimization.
- Forms display success only after storage succeeds; owner email notification calls require a verified sending domain and a proven send. Why: never claim undelivered notifications.
- Legal page content is an editable draft and must not invent retention periods or commercial guarantees. Why: business/legal approval remains with the owner.
