# ClockCamp

Monorepo for ClockCamp — time tracking and workforce management.

## Structure

- `client/` — Next.js 16 web app
- `server/` — backend API (not initialized yet; planned Express 5 + TypeScript — see `server/README.md`)

## Getting started

```bash
npm install
npm run dev
```

Root scripts forward to workspace packages:

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run lint:fix`
- `npm run typecheck`
- `npm run format`
