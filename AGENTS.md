<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Reading Portfolio project rules

## Product and content

- This repository publishes a personal reading archive generated from a private Feishu knowledge base.
- `content/notes/` is a generated MDX snapshot. Do not hand-edit generated notes unless the user explicitly requests a content correction.
- User-visible counts must come from `getStats()` in `src/lib/notes.ts`; never hardcode note, domain, or featured counts in page copy or repository documentation.
- The public site is `https://reading-portfolio-two.vercel.app`.

## Stack and source of truth

- Next.js 16.2.6 with App Router and static generation.
- TypeScript, React 19, Tailwind CSS 4, MDX, and `gray-matter`.
- `src/lib/notes.ts` owns domain definitions, content loading, and statistics.
- `scripts/sync-feishu.mjs` owns Feishu node-token mappings and synchronization behavior.
- When adding a Feishu-backed domain, add a matching slug to both `DOMAIN_TOKEN_MAP` and `DOMAINS`.
- A Feishu title containing `⭐` becomes a featured note (`starred: true`).

## Commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the exact dependencies from `package-lock.json` |
| `npm run dev` | Start the local development server on `http://localhost:3000` |
| `npm run sync` | Append new Feishu notes to `content/notes/` |
| `npm run lint` | Run ESLint |
| `npm run build` | Create and validate the production build |
| `npm run start` | Serve the completed production build |
| `npx vercel --prod` | Deploy to production; run only when the user explicitly requests deployment |

`npm run sync` requires an authenticated `lark-cli`. It skips an MDX file when the matching object token already exists, so it does not update previously synchronized notes.

## Structure

```text
content/notes/        Generated MDX notes
docs/assets/          Long-lived visuals referenced by repository docs
docs/superpowers/     Approved implementation designs
scripts/              Feishu synchronization scripts
src/app/              App Router pages and routes
src/components/       Shared UI components
src/lib/notes.ts      Content data layer
```

## Verification and maintenance

- For code or content-data changes, run `npm run lint` and `npm run build`.
- For documentation-only changes, also run `git diff --check` and verify every referenced local path exists.
- Update `docs/assets/reading-portfolio-home.png` after a material visible change to the homepage.
- Keep README and SEO copy stable: describe the project without embedding counts that change whenever notes are synchronized.
- Do not run Feishu sync or production deployment merely as a verification step.
