<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# ClockCamp — Project Conventions

## Repository Layout (Monorepo)

ClockCamp is an **npm-workspaces monorepo**:

```
clockcamp/
  client/                         # @clockcamp/client — Next.js 16 web app
    app/
    components/
    lib/
    public/
    next.config.ts
    tsconfig.json
    eslint.config.mjs
    ...
  server/                         # @clockcamp/server — backend API (not initialized yet)
  package.json                    # root workspace scripts
  package-lock.json
  AGENTS.md
  TODO.md                         # known issues and unfinished work, fixed later
```

- Run commands from the repo root; root scripts forward to the `@clockcamp/client` workspace:
  `npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`,
  `npm run format`.
- All rules below apply **inside `client/`** unless stated otherwise.
- `server/` is reserved for the backend and is **not initialized yet** (currently only
  `server/README.md`). When backend work starts: create `server/package.json`, add
  `"server"` to the root `package.json` `workspaces` array, and add root scripts for it.
- Planned backend stack: **Express 5 + TypeScript** (modular structure — see "Planned
  Server Structure"), PostgreSQL + Prisma/Drizzle, Redis + BullMQ, Socket.IO, S3-compatible
  storage. Backend code has **not** been started yet.
- Do **not** add a client-side API layer (`client/lib/api/`) until the backend exists.
  Shared API contracts/types should move into a shared workspace package once the server
  is initialized.
- Do not create `apps/` — the top-level app folders are `client/` and `server/`.

## Client Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript** (`strict`)
- **Tailwind CSS v4** (no `tailwind.config`; tokens live in `client/app/globals.css`)
- **shadcn/ui** with **Base UI** (`@base-ui/react`, style `base-rhea`) — not Radix
- **next-themes** for theming; light is the default (`D` toggles dark in
  development only)
- **lucide-react** for icons, **class-variance-authority** for variants
- Prettier (`semi: false`, double quotes, Tailwind class sorting) + ESLint flat config
  (`client/eslint.config.mjs`): Next core-web-vitals + TypeScript, `eslint-config-prettier`,
  no unused vars, consistent type imports,
  `no-explicit-any` (warn), `no-console` (warn, allows warn/error)

## Client Folder Structure

```
client/
  app/
    layout.tsx                    # root layout: metadata, fonts + <Providers>
    globals.css                   # Tailwind v4 + shadcn theme tokens
    (auth)/                       # public auth route group
      signin/page.tsx             # thin page -> modules/auth/sign-in
      signup/page.tsx             # thin page -> modules/auth/sign-up
      forgot-password/page.tsx    # thin page -> modules/auth/forgot-password
      reset-password/page.tsx     # thin page -> modules/auth/reset-password
      verify-email/page.tsx       # thin page -> modules/auth/verify-email
      accept-invitation/page.tsx  # thin page -> modules/auth/accept-invitation
    (dashboard)/                  # authenticated route group
      layout.tsx                  # wraps children in components/layout
      page.tsx                    # thin page -> modules/dashboard
      settings/page.tsx           # thin page -> modules/settings

  components/
    layout/                       # app shell
      index.tsx                   # composes Sidebar + Navbar + children
      navbar.tsx                  # top bar, with the button that opens/closes the sidebar
      sidebar.tsx                 # AppSidebar, built on components/ui/sidebar
      nav-items.ts                # menu sections, links and icons
    modules/                      # feature UI (one flat folder per feature)
      auth/                       # auth pages stay grouped under auth/
        sign-in/index.tsx         # SignInModule
        sign-up/index.tsx         # SignUpModule
        brand-panel.tsx           # shared by all auth pages (rendered in the auth layout)
        google-sign-in.tsx        # shared Google button + divider
        password-input.tsx        # shared password field with Show/Hide
        password-rules.tsx        # shared live password checklist
        forgot-password/index.tsx # ForgotPasswordModule
        reset-password/index.tsx  # ResetPasswordModule
        verify-email/index.tsx    # VerifyEmailModule
        accept-invitation/
          index.tsx               # AcceptInvitationModule
          invitation-form.tsx     # the form, used only by this module
      dashboard/                  # owner dashboard
        index.tsx                 # DashboardModule: arranges the sections, passes data as props
        data.ts                   # placeholder data, imported only by index.tsx
        <section>.tsx             # one file per section of the design (stat-card.tsx, ...)
      settings/index.tsx          # SettingsModule
    providers/                    # app-wide client providers
      index.tsx                   # composes all providers
      theme-provider.tsx
    ui/                           # shadcn/ui primitives (generated; do not hand-roll)

  lib/
    hooks/                        # feature data layer (React Query)
      use<Feature>.ts             # queries + mutations for that feature
    store/                        # Zustand global client state
      index.tsx
    fonts.ts                      # next/font definitions
    utils.ts                      # cn() helper
    constants.ts                  # app-wide constants (APP_NAME, ROUTES, ...)
    schemas/                      # Zod form schemas, one file per feature
      <feature>.schema.ts
    types/                        # shared web types
      index.ts                    # global/shared types (Nullable, Maybe, ...)
      <feature>.types.ts          # feature-specific types (accept-invitation.types.ts, ...)

  hooks/                          # NOT used — hooks belong in lib/hooks/ (or colocated in a module)
```

## Core Rules

### 1. Pages are thin

`page.tsx` files only handle route-level concerns: `metadata`, `params`/`searchParams`,
`Suspense`/loading/error wrappers, auth guards — then render ONE module. No UI markup,
styling, state, or data fetching in pages.

```tsx
// client/app/(dashboard)/<feature>/page.tsx
import type { Metadata } from "next"

import FeatureModule from "@/components/modules/<feature>"

export const metadata: Metadata = {
  title: "<Feature>",
}

const FeaturePage = () => <FeatureModule />

export default FeaturePage
```

Metadata is a route-level concern and lives in `page.tsx`, never in the module.

### 2. Feature modules live in `client/components/modules/<feature>/`

- One flat folder per feature: `components/modules/<feature>/index.tsx`.
- Exception: **auth pages stay grouped under `components/modules/auth/`**
  (`auth/sign-in/index.tsx`, `auth/sign-up/index.tsx`, etc.).
- Do NOT nest feature modules under `dashboard/` (no `modules/dashboard/settings`).
- `index.tsx` is the feature's entry point and exports the `*Module` component.
- Colocate feature-specific sub-components, local hooks, types, and helpers
  inside that feature folder. Name every folder and file in lowercase
  kebab-case (`accept-invitation/invitation-form.tsx`), never PascalCase or camelCase. Only the
  component inside uses PascalCase (`InvitationForm`), and hook files are named `useXxx.ts`
  (`lib/hooks/use-mobile.ts` keeps the name shadcn gave it).
- **Pages with several sections:** one file per section of the design. `index.tsx` only arranges
  them. Until the backend exists, placeholder data lives in the feature's `data.ts`; only
  `index.tsx` imports it and passes it down as props, so real data replaces it in one place.
- Put `"use client"` only on the module/leaf components that need it — never on pages
  unless strictly required.

### 3. Data & state

- **Server state (fetching, caching, mutations):** React Query hooks in
  `lib/hooks/use<Feature>.ts` (one file per feature). Keep queries and mutations for a
  feature in its `use<Feature>.ts` file; export hooks named `useXxx`.
- **Global client state:** Zustand store in `lib/store/index.tsx` (split into slices in
  `lib/store/` once it grows).
- **Local UI state:** keep in the component/module (`useState`, `useReducer`).
- **Providers:** compose in `components/providers/index.tsx` (theme, React Query, etc.).
- Do not add server-state libraries or stores to components directly; go through `lib/`.
- Top-level `hooks/` must not be used; hooks live in `lib/hooks/` or are colocated in a module.

### 3.1 Types & constants

- **Feature types:** one file per feature in `lib/types/<feature>.types.ts`
  (`lib/types/accept-invitation.types.ts`, ...). Import with
  `@/lib/types/<feature>.types`.
- **Global/shared types:** `lib/types/index.ts` (`Nullable`, `Maybe`, ...). Import with
  `@/lib/types`. Only put truly cross-feature types here; keep feature-specific types in
  their own file.
- **Constants:** app-wide values in `lib/constants.ts` (`APP_NAME`, `APP_DESCRIPTION`,
  `ROUTES`, ...). Import with `@/lib/constants`. Never hardcode app name, routes, or
  repeated literals in components/pages. Split into `lib/constants/` only if it grows
  large.
- **Forms:** React Hook Form + `zodResolver` with the shadcn `Field` components
  (`@/components/ui/field`). Wrap each input in `Controller` + `Field`, and show messages
  with `FieldError`. Do not hand-roll labels, errors, or form state.
- **Validation schemas:** one Zod file per feature in `lib/schemas/<feature>.schema.ts`
  (`lib/schemas/auth.schema.ts`, ...). Import with `@/lib/schemas/<feature>.schema` and
  infer form types from the schema.
- Client-only types/constants stay in `client/lib/`; only cross-app (client + server)
  contracts go into a shared workspace package once the backend exists.

### 4. Routing

- `(auth)` = unauthenticated pages, `(dashboard)` = authenticated app.
- Layout for the dashboard shell is `components/layout`, rendered by
  `app/(dashboard)/layout.tsx`.
- Path alias (configured in `client/tsconfig.json`): `@/*` → `client/*`
  (`@/components/...`, `@/lib/...`). It is NOT the monorepo root.

### 4.1 Metadata

- Root `app/layout.tsx` exports `metadata` using `APP_NAME` / `APP_DESCRIPTION` from
  `@/lib/constants` (`default: APP_NAME`, `template: "%s | ${APP_NAME}"`).
- Every `page.tsx` exports its own `metadata` with a short title:
  `export const metadata: Metadata = { title: "<Feature>" }`. The root template appends
  `| ${APP_NAME}`.
- Metadata belongs in route files only — never in modules.

### 5. UI & styling

- **shadcn/ui first, matched to the design — permanent rule.** Before building any UI, check
  whether shadcn has a component for it (sidebar, dialog, dropdown menu, table, tabs, card, badge,
  avatar, ...) and use it, including its sub-parts (`SidebarMenuBadge`, not a styled `<span>`).
  - Use the most complete component: `sidebar`, not a hand-built sidebar on top of `sheet`.
  - Then make it match the design with theme tokens, standard Tailwind steps, and variants or
    sizes in `components/ui`. The design decides the look; shadcn provides the structure and
    behavior.
  - Hand-build only what shadcn has no component for, and say so when handing over the work.
  - Leave out parts of shadcn examples that the design does not show.
  - When the CLI asks to overwrite an existing `components/ui` file, answer no: those files hold
    our own changes. Keep files it adds as dependencies (`sidebar` needs `sheet`).
- Add shadcn primitives with `npx shadcn@latest add <name>` (run inside `client/`) into
  `components/ui/` (Base UI style `base-rhea`; config in `client/components.json`).
- Use `cn()` from `@/lib/utils` for conditional classes; use `cva` for variants.
- Theme tokens (colors, radius, sidebar, charts) are defined in `app/globals.css` using
  Tailwind v4 `@theme inline` + oklch CSS variables. Do not hardcode hex colors when a
  token exists.
- **Colors — theme tokens only.** Never use custom/hardcoded colors anywhere in
  components, modules, or pages: no hex/rgb/hsl/oklch values, no arbitrary color classes
  (`bg-[#...]`, `text-[...]`, `bg-[color-mix(...)]`), no Tailwind palette colors
  (`bg-green-500`, `text-white`, `border-gray-200`, etc.), and no inline color styles.
  Always use the semantic Tailwind theme variables defined in `client/app/globals.css`
  (`bg-background`, `text-foreground`, `bg-card`, `text-card-foreground`, `bg-popover`,
  `bg-primary`, `text-primary-foreground`, `bg-secondary`, `bg-muted`,
  `text-muted-foreground`, `bg-accent`, `text-accent-foreground`, `bg-destructive`,
  `bg-success`, `text-success-foreground`, `bg-warning`, `text-warning-foreground`, `bg-info`,
  `text-info-foreground`,
  `border-border`, `border-input`, `ring-ring`, `bg-sidebar`, `text-sidebar-foreground`,
  `bg-sidebar-accent`, `text-sidebar-accent-foreground`, `border-sidebar-border`, etc.).
- **Need a softer/lighter color?** Reuse the same theme token with an opacity modifier
  instead of creating a new color — e.g. `bg-primary/10`, `text-muted-foreground/70`,
  `border-border/50`, `hover:bg-accent/80`, `ring-ring/30`.
- **Fonts — two only, used the same way on every screen.**
  - **Space Grotesk (`font-heading`)**: page titles, section, card and dialog headings, the brand
    name, large marketing text, and figures: dashboard totals, running timers, chart values, and
    numbers in table columns.
    `h1`–`h6` get it automatically from `globals.css`; add `font-heading` only when large text
    is not a heading element. Use `font-semibold`, plus `tabular-nums` for figures.
  - **Inter (`font-sans`, the default)**: everything else — body text, labels, inputs, buttons,
    navigation, tables, badges, and help text.
  - Use real heading elements for titles, and never add another font without asking the user.
- **No custom styling — permanent rule, no exceptions without the user's approval.** In
  pages, modules, and layout components, never use:
  - custom CSS: extra CSS files, CSS modules, `<style>` tags, `style={{ }}`, or custom classes
  - custom colors: hex, rgb, hsl, oklch, or Tailwind palette colors
  - arbitrary values of any kind: `text-[0.8125rem]`, `mt-[13px]`, `p-[1.5px]`, `w-[45.7%]`,
    `leading-[1.1]`, `tracking-[-0.02em]`
  - made-up numbers for margin, padding, gap, width, or height: `mt-1.25`, `max-w-110`,
    `w-11/24`. Use only Tailwind's documented default steps (`mt-1`, `mt-4`, `p-6`,
    `max-w-md`, `w-1/2`)
  - shared class-string constants such as `INPUT_CLASS`
- **When a design does not fit the scale,** use the nearest standard step; do not match Figma to
  the pixel with a custom value. If a value is truly needed across the app, ask the user, then
  add it as a variable in `globals.css` or as a variant or size in `components/ui`.
- Control styles (height, border, background) live in the shared `components/ui` primitives.
  Code generated by shadcn may keep its own arbitrary values. Brand image files in
  `client/public/` may contain their own colors.
- Raw color values belong **only** in `client/app/globals.css` (`:root` light and `.dark`
  dark blocks). If a genuinely new semantic color is needed, add the token in both themes
  and map it in `@theme inline`; then use the Tailwind utility.
- Do not add `dark:` color overrides for colors already backed by a theme token — the CSS
  variables swap automatically between light and dark modes. Only use `dark:` for
  non-color differences (shadows, opacity, etc.).
- Icons: `lucide-react`.
- Images: use `next/image` with files from `client/public/`; never a raw `<img>`.

## Adding a New Client Feature (Checklist)

1. Create route `client/app/(<group>)/<feature>/page.tsx` — `metadata` + thin wrapper only.
2. Create `client/components/modules/<feature>/index.tsx` exporting `<Feature>Module`
   (auth features go under `components/modules/auth/<feature>/`).
3. Add data hooks `client/lib/hooks/use<Feature>.ts` if the feature talks to the API.
4. Add feature types in `client/lib/types/<feature>.types.ts` if needed (global types in
   `client/lib/types/index.ts`).
5. Add shared constants to `client/lib/constants.ts` (routes, app name, fixed values).
6. Add Zustand slice/state in `client/lib/store/` only if state is truly global.
7. Wire any new provider through `client/components/providers/index.tsx`.
8. Use existing `components/ui` primitives before creating new ones.

## Planned Server Structure (Express 5)

Not initialized yet — do not create backend code until backend work starts.

```
server/
  src/
    index.ts                      # bootstrap (env, db, listen)
    app.ts                        # express app: middleware + route mounting
    config/
      env.ts                      # zod-validated env vars
    modules/
      <feature>/
        <feature>.routes.ts       # HTTP method + path -> controller only
        <feature>.controller.ts   # req/res handling, calls service
        <feature>.service.ts      # business logic (framework-agnostic)
        <feature>.schema.ts       # zod schemas + inferred types
    middlewares/
      auth.ts                     # verify access token
      validate.ts                 # zod validation middleware
      error.ts                    # central error handler
      not-found.ts
    lib/
      db.ts                       # Prisma/Drizzle client
      logger.ts                   # pino
      tokens.ts                   # JWT helpers
      queue.ts                    # BullMQ (when needed)
    types/
      express.d.ts                # augmented Request (req.user)
```

Server rules:

- Flow is **routes → controller → service**. Routes only map HTTP to controllers;
  controllers only parse request / shape response; services hold business logic and never
  touch `req`/`res`.
- Validate input with Zod schemas (`<feature>.schema.ts`); infer types from schemas
  instead of duplicating them.
- Use one central error handler + a typed `AppError`; no scattered `try/catch` in handlers.
- Middleware is only for cross-cutting concerns (auth, validation, logging, errors).
- Planned libraries: `express@5`, `zod`, `cors`, `helmet`, `cookie-parser`,
  `pino` + `pino-http`, Prisma or Drizzle + PostgreSQL, `jose`/`jsonwebtoken` + argon2/bcrypt,
  `tsx` (dev), `tsc` (build), `vitest` + `supertest` (tests). Add `socket.io` and `bullmq`
  when real-time timers/jobs are needed.
- When initializing the backend: create `server/package.json`, add `"server"` to the root
  `package.json` `workspaces`, add root scripts forwarding to it, and move cross-app
  contracts (types/Zod schemas) into a shared workspace package.

## Commands (run from repo root)

- `npm run dev` — start the client dev server
- `npm run build` — build the client
- `npm run start` — start the production client
- `npm run lint` — ESLint (client workspace)
- `npm run lint:fix` — ESLint with autofix
- `npm run typecheck` — `tsc --noEmit` (client workspace)
- `npm run format` — Prettier (client workspace)

Direct workspace commands (e.g. `npm run <script> -w @clockcamp/client`) or running
inside `client/` also work.

## Scaffolding Status

- The client folder structure above is the target layout. `lib/hooks/`, `lib/store/` and
  feature type files are created only when a feature needs them; do not add empty
  placeholder files. `@tanstack/react-query` and `zustand` are not installed yet.
- Backend is **not initialized** (`server/` has only `README.md`). Do not add API calls
  that expect endpoints until the server exists.
- When the first real client feature needs React Query/Zustand:
  1. Install the library (`@tanstack/react-query` / `zustand`) in `@clockcamp/client`.
  2. Create the hooks/store file in `client/lib/hooks/` or `client/lib/store/`.
  3. Compose the React Query provider in `client/components/providers/index.tsx`.
