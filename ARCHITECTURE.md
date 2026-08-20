# Architecture

Papertrail is a deliberately small Next.js App Router document workspace.

- `src/app/editor-app.tsx` is the vertical feature surface. It owns the user flow: document list, editor, import, save, and sharing dialog.
- `src/lib/demo-data.ts` provides three seeded demo users and documents so the product is reviewable without credentials.
- `src/lib/repository.ts` is the persistence boundary. Local storage keeps the demo usable immediately; when Supabase environment variables exist, saves also upsert into Supabase.
- `supabase/schema.sql` creates the document, user, and sharing tables with intentionally simple demo policies.

The editor uses browser-native `contentEditable` and `execCommand` to keep the assignment focused on the product workflow. The next production step would be replacing that surface with a structured editor model and real Supabase Auth/RLS policies.
