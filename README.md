# Homework Tracker

Track homework on a class-basis with ease.

## Developing

```bash
# Install dependencies
pnpm i

# Login to doppler (if not done already)
doppler login

# Setup the project
doppler setup

# Start a dev server
doppler run -- pnpm run dev
```

## Deployment

Deployment is automatically handled by Cloudflare pages.

## Mobile API

JSON endpoints used by the HomeworkTracker Android app. Send `Authorization: Bearer <token>` on every request except login and register. Dates are `YYYY-MM-DD`.

| Method | Path | Body | Returns |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | `email`, `password` | `token`, `expiresAt`, `user` |
| POST | `/api/auth/register` | `firstName`, `lastName`, `email`, `password` | `token`, `expiresAt`, `user` |
| POST | `/api/auth/logout` | | 204 |
| GET | `/api/me` | | user |
| POST | `/api/me/password` | `currentPassword`, `newPassword` | 204 |
| GET | `/api/courses` | | courses with assignments |
| POST | `/api/courses` | `name`, `professorName?` | course |
| DELETE | `/api/courses/:id` | | 204 |
| POST | `/api/courses/:id/assignments` | `name`, `dueDate` | assignment |
| PATCH | `/api/assignments/:id` | `status` (`Incomplete` or `Complete`) | assignment |
| DELETE | `/api/assignments/:id` | | 204 |

Errors return `{ "message": string, "errors"?: { field: string[] } }`.

For local testing without Doppler: `DATABASE_URL=file:local.db pnpm drizzle-kit push` then `DATABASE_URL=file:local.db pnpm vite dev --host`.
