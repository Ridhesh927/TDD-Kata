---
trigger: glob
globs: "backend/**/*.ts, backend/**/*.prisma"
description: TypeScript, Express, Prisma, PostgreSQL, security, and backend architecture conventions.
---

# Backend Rules

- Use Node.js, TypeScript, Express, PostgreSQL, and Prisma.
- Keep `app.ts` independently testable; start the listening server only from `server.ts`.
- Separate routes, controllers, services, repositories, middleware, validators, and tests by responsibility.
- Validate request params, query strings, and bodies at boundaries (Zod is the selected validation library unless the developer approves otherwise).
- Use explicit types, strict compiler settings, and typed error handling.
- Hash passwords; never log passwords, JWTs, database URLs, or secrets.
- Verify JWT signatures, expiry, and required claims. Derive identity/role from verified claims, never request-body fields.
- Enforce admin and booking-owner authorization on the server.
- Enforce unique email and event code with database constraints as well as friendly application errors.
- Use transactions/atomic conditional updates for booking and cancellation. Do not read inventory and later decrement it in an unprotected separate operation.
- Capture ticket price at booking time; store money as integer minor units.
- Reject non-integer ticket counts, counts below one, overbooking, past/started events, cancellation after event start, and repeated cancellation.
- Do not hard-delete booking history. Preserve cancelled bookings.
- Do not introduce Redis, queues, microservices, Kubernetes, or other optional infrastructure unless a demonstrated requirement justifies it.
