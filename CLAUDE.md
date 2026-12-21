# TESTAGENT
 
A small shop app (storefront, BFF and API) that is built to be investigated. A separate "Production Error Investigator" agent reads its logs and git history to find why it broke.
 
Cron jobs and a Redis queue worker will be added later. Write code so they can reuse the backend services.
 
## Planted bugs (read first)
 
- This repo contains bugs that are planted on purpose, each in its own commit.
- They are listed in `BUGS.md`. Never fix, refactor away or "improve" them unless the task says so.
- When asked to plant a bug, make it realistic and add it to `BUGS.md` (commit, symptom, expected cause).
 
## Layout
 
- `frontend`: Next.js (App Router, TypeScript). The frontend, plus a BFF (backend for frontend).
- `backend`: Express on Node.js (TypeScript). A separate backend, a monolith split into modules. It is not part of Next.js.
- One repo, one git history. Add new top-level folders (such as `jobs/`) only when asked.
 
```
Browser -> Next.js (pages + BFF route handlers) -> Express API -> Postgres
```
 
## Rules for everything
 
- Write only what is needed. No extra features, files or abstractions.
- Keep code easy and simple. Comments explain why, not what. Add them only where they help.
- Apply DRY, SOLID and other sensible principles so the code is production level.
- TypeScript strict. No `any`. Use ESLint and Prettier. Tests use Vitest.
- Do not invent new components or code styles. Follow these rules and the patterns already in the repo.
- Git: small commits with clear messages (what changed and why). The agent reads this history.
- Do not run lint, typecheck or build unless the user asks for it. Running the tests written for new code is fine.
 
## Frontend (`frontend`)
 
**Structure**
- `features/<name>/` holds `components/`, `api.ts`, `store.ts` and `types.ts`.
- Pages in `app/` stay thin and only put features together. Use server components by default.
- Types are written by hand, not generated from the backend.
 
**BFF (backend for frontend)**
- The browser only talks to Next.js, through route handlers in `app/api/*` or server actions. It never calls Express directly.
- The BFF calls Express through one server-only client, `lib/apiClient.ts`. Nothing else calls the Express API.
- The Express URL and secrets are server-only environment variables.
- The BFF reshapes data for the UI, keeps the auth token in an httpOnly cookie, and passes the request ID to Express.
- The BFF returns the same success and failure shape as the API (see Examples) and logs errors with the same fields.
 
**UI**
- shadcn/ui only. Never edit files in `components/ui/`. Build feature components by composing shadcn parts, every one of them (navbar, pagination, toast, sidebar and so on).
- Theming only through CSS variables in `globals.css`.
- Mobile first, with Tailwind. Components are small and reusable.
- Use shadcn Skeleton for loading states.
 
**State**
- Zustand, one small store per feature (cart, auth), with actions inside the store. No global mega-store.
- Use functions and hooks. No classes in the frontend.
 
**Motion and performance**
- Framer Motion for movement. Use `LazyMotion`, and respect reduced motion.
- Animate only `transform` and `opacity`. Nothing may appear or disappear abruptly: use transitions and `AnimatePresence`.
- Animations are smooth and short, never slow or laggy. Do nothing that blocks the main thread.
- Scrolling: native scroll with CSS smooth behavior. Add a smooth scroll library only if asked, and turn it off for reduced motion.
 
**Errors**
- A shared error boundary, and one `reportError` helper that sends frontend errors to the logger.
- Basic accessibility: labels, focus states, keyboard use.
 
## Backend (`backend`)
 
**Structure**
- Each feature lives in `src/modules/<name>/` with `router`, `controller`, `service` and `repository` files.
- Routers define routes and validation. Controllers handle HTTP only. Services hold the business logic and know nothing about Express. Repositories are the only code that uses Prisma.
- A module uses another module only through its service, never its repository.
- Use OOP: classes with constructor injection, wired in one composition file.
- Shared code lives in `src/shared/` (config, logger, errors, middleware, response helpers).
- `src/composition.ts` creates and connects the classes. `src/app.ts` builds the Express app. `src/api/v1/index.ts` mounts each module's router. `src/server.ts` starts it.
 
**API**
- Version every route under `/api/v1`. Add `v2` only for breaking changes.
- Use the `http-status-codes` library. No bare numbers.
- Central responses only, built by one response helper (see Examples).
- One `AppError` base class with subclasses (such as `NotFoundError`). One error handler turns every error into the failure shape and logs it once.
- Validate requests with Zod.
 
**Data and config**
- Postgres with Prisma. Schema changes go through migrations.
- Only `shared/config.ts` reads environment variables, and it validates them at startup.
 
**Logging and middleware**
- Winston with JSON output and weekly rotating files (`winston-daily-rotate-file`, pattern `YYYY-ww`), plus console output.
- Every log line has a request ID, service, module and level. Errors also have the stack trace.
- Middleware: request ID, request logging, Helmet, CORS, rate limiting, error handler.
- Add a health route. Shut down gracefully.
 
## Examples
 
**Success response** (`201`)
```json
{
  "success": true,
  "data": { "id": "ord_1024", "status": "PENDING", "totalCents": 259800 },
  "requestId": "b7f3c2e1-5d4a-4c1e-9a2b-8f6d0e3a1c77"
}
```
 
**Failure response** (`400`)
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request body",
    "details": [{ "field": "items", "issue": "Required" }]
  },
  "requestId": "b7f3c2e1-5d4a-4c1e-9a2b-8f6d0e3a1c77"
}
```
 
**Request log line** (info, one per request, written after the response is sent)
```json
{"timestamp":"2026-12-21T05:12:28.960Z","level":"info","service":"backend","module":"http","requestId":"b7f3c2e1-5d4a-4c1e-9a2b-8f6d0e3a1c77","message":"request completed","method":"POST","route":"/api/v1/orders","statusCode":201,"durationMs":48}
```
 
**Error log line** (5xx is `error` with a stack trace, 4xx is `warn` without one; logged once by the error handler)
```json
{"timestamp":"2026-12-21T05:13:40.481Z","level":"error","service":"backend","module":"orders","requestId":"c91a0d44-27be-4f0a-8d35-1e6b7a9f2c10","message":"Cannot read properties of undefined (reading 'code')","method":"POST","route":"/api/v1/orders","statusCode":500,"code":"INTERNAL_ERROR","stack":"TypeError: Cannot read properties of undefined (reading 'code')
    at OrderService.applyCoupon (backend/src/modules/orders/order.service.ts:42:31)
    at OrderService.create (backend/src/modules/orders/order.service.ts:25:12)"}
```
A failed request writes two lines with the same `requestId`: the error line above and then its `request completed` line. `route` is the route pattern (`/api/v1/products/:id`), not the raw URL.
 