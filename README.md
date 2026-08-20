This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Papertrail review

Papertrail is a focused collaborative document editor built with Next.js App Router, Tiptap, Tailwind CSS, Supabase, and Vercel.

Without Supabase values, the demo uses seeded users and browser local storage, so the complete product flow is still reviewable. To enable Supabase persistence, create a project, run `supabase/schema.sql` in the SQL editor, and add the two public variables from `.env.example` to `.env.local`.

Review flow:

- Create a document with **New document**, rename it, format text, and press **Save**.
- Use the Tiptap toolbar for bold, italic, underline, headings, and ordered or unordered lists.
- Refresh to verify local persistence.
- Use **Import file** with a `.txt` or `.md` file. Other types are intentionally rejected.
- Use **Attach** in the editor to associate any file with the active document; the attachment name and metadata are persisted with that document.
- Use **Insert file** in the editor to append a `.txt` or `.md` file into the existing draft.
- Open **Share** and grant Noah or Sofia edit access.

Commands:

```bash
npm install
copy .env.example .env.local
npm run dev
npm run lint
npm test
npm run build
```

For Vercel, import the repository with the Next.js preset and add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Project Settings when using Supabase persistence. Real authentication, strict per-user RLS, real-time cursors, conflict resolution, and `.docx` parsing are intentionally deferred for this timebox; see `ARCHITECTURE.md` for the rationale.
