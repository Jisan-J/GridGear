<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Repository notes

Next.js 16.4.6 App Router client for an equipment-rental app (this git repo is only `client/`; sibling folders under `D:\Coding\PH MERN` are unrelated projects). Path alias `@/*` maps to the repo root (`tsconfig.json`).

## Commands

- `npm run lint` → `eslint` (flat config, no args needed)
- `npm run typecheck` → `tsc --noEmit`
- `npm run format` → Prettier `--write` over `**/*.{ts,tsx}` — it **mutates files** (sorts Tailwind classes via `prettier-plugin-tailwindcss`), so run it deliberately, not as a check
- `npm run dev` / `npm run build` / `npm run start`
- No test runner exists — don't look for one, don't invent `npm test`.

Verification order: `lint` → `typecheck` → `build`.

## Environment gotcha

`lib/auth.ts` throws at module load if `MONGODB_URI` is unset, and `app/api/auth/[...all]/route.ts` imports it. So `next dev`/`next build` fail without that var even for pages that don't use auth. A local `.env` exists (gitignored); never commit or delete it. `lib/auth-client.ts` reads optional `NEXT_PUBLIC_BETTER_AUTH_URL` (defaults to `http://localhost:3000`).

## Auth & data

- better-auth + `@better-auth/mongo-adapter`, DB `equipment_rental`. User `role` is an additional field defaulting to `customer` (`owner`/`admin` also used).
- **No middleware/route guards exist yet** — dashboard pages under `app/dashboards/{admin,owner,customer}` are not access-checked; don't assume they are protected.
- Most UI is fed by mock data in `data/market.ts` (`initialItems`, `categories`, `money`, `units`) — there is no backend API for equipment/booking yet. Detail routes are hardcoded (`app/equipment/item-N/page.tsx`).
- Page files under `app/` are thin re-exports of components in `components/` (e.g. `app/page.tsx` re-exports `@/components/home`); keep that split.

## UI components

- shadcn/ui style: add components with `npx shadcn@latest add <name>` into `components/ui/` (import as `@/components/ui/<name>`). Most are client components.
- Tailwind CSS v4 (PostCSS plugin, no `tailwind.config`); theme tokens live in `app/globals.css`.
- Prettier: no semicolons, double quotes, LF — match existing files.
- `CLAUDE.md` is just `@AGENTS.md`; this file is the single source of agent instructions.
