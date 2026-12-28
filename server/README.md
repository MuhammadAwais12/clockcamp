# ClockCamp Server

Backend API for ClockCamp. **Not initialized yet** — this folder only contains this plan.

## Planned stack

- **Express 5 + TypeScript** with a strict modular structure (no NestJS)
- PostgreSQL + Prisma or Drizzle
- Redis + BullMQ for background jobs (reports, payroll, notifications, screenshot processing)
- Socket.IO for live timers/status
- S3-compatible storage for screenshots/attachments
- Zod for validation, pino for logging, Vitest + Supertest for tests

## Planned structure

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
      auth.ts
      validate.ts
      error.ts
      not-found.ts
    lib/
      db.ts
      logger.ts
      tokens.ts
      queue.ts                    # BullMQ (when needed)
    types/
      express.d.ts
```

## Rules

- Flow is **routes → controller → service**. No business logic in routes/controllers and
  no `req`/`res` in services.
- Validate all input with Zod schemas; infer types from schemas.
- One central error handler + typed `AppError`.
- Middleware only for cross-cutting concerns (auth, validation, logging, errors).

## Workspace integration (when initialized)

Add a `package.json` here, add `"server"` to the root `package.json` `workspaces` array,
and add root scripts forwarding to it. Move cross-app API contracts (types/Zod schemas)
into a shared workspace package once both sides exist.
