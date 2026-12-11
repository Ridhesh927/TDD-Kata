# Incubyte Event Ticket Booking — Workspace Instructions

## Mission
Build the Event Ticket Booking System exactly against the supplied Incubyte assessment PDF. The PDF is the acceptance authority. Do not silently add, remove, or reinterpret requirements. If a requirement is ambiguous, record the ambiguity and propose the smallest defensible decision.

## Human/AI working agreement
- The developer uses a hybrid workflow: the developer owns product decisions, architecture choices, core business logic, debugging, verification, and final acceptance.
- The agent may assist with scaffolding, repetitive code, test suggestions, explanations, and targeted implementation proposals.
- Never claim the developer manually wrote AI-generated code.
- Never fabricate test results, manual work, commit history, timestamps, or AI-use records.
- Before substantial edits, explain the plan and files expected to change. Prefer small, reviewable changes.
- Do not overwrite existing work without inspecting it and explaining the impact.
- Do not run destructive commands, migrations that drop data, force pushes, or broad refactors without explicit approval.
- When reviewing code, identify correctness/security issues before style preferences. Give concrete file/line references where possible.

## Assessment compliance
- Backend: Node.js, TypeScript, Express.
- Database: persistent PostgreSQL; in-memory storage is not acceptable.
- Frontend: React SPA using HTML5, CSS3, Tailwind CSS.
- Authentication: registration, login, token-based authentication, protected routes, and admin-only operations.
- Follow every endpoint and business rule in the assessment PDF.
- Use TDD: write a meaningful failing test before implementing each behavior; demonstrate RED, GREEN, REFACTOR in real work.
- Maintain frequent, truthful Git commits with descriptive messages.
- For every commit where AI assistance was used, include the assessment-required AI co-author trailer. Verify the correct identity/email for the AI tool; do not invent identities.
- README must contain the exact heading `My AI Usage`, describe tools, actual uses, and reflection.
- Preserve every AI session used for this assessment in `prompts/` exactly as exported/saved. Do not summarize, edit, or convert exports. Redact only credentials, personal information, and local paths as allowed by the assessment. If a tool has no export, save a complete copy and identify the tool.
- Start from a fresh repository. Do not reuse or adapt a previous assessment repository.
- Do not copy code from other repositories or developers.

## Technical standards
- Use strict TypeScript. Avoid `any`; if unavoidable, explain and isolate it.
- Keep HTTP concerns in controllers/routes, business rules in services, persistence in repositories/data-access modules, and cross-cutting concerns in middleware.
- Validate all external input at the API boundary.
- Hash passwords with a suitable password-hashing library. Never store plaintext passwords.
- Enforce authorization on the server; never trust a client-supplied role or user ID.
- Use database constraints for invariants such as unique email and event code.
- Booking and cancellation must be transaction-safe and must not oversell or restore seats twice.
- Store the ticket price captured at booking time so historical totals do not change when event prices change.
- Use consistent UTC timestamp handling and integer minor currency units (paise) for INR amounts.
- Return consistent HTTP status codes and error shapes. Do not leak secrets or stack traces to clients.
- Add pagination only if it does not delay mandatory requirements.

## Testing standards
- Unit tests: pure business rules and validation.
- API integration tests: Express routes, middleware, database behavior, authorization, and error responses.
- Browser E2E tests: only critical user journeys.
- k6: performance/concurrency experiments; performance tests do not replace correctness tests.
- Never claim coverage or test success unless the command was run and its output inspected.
- For booking concurrency, assert final inventory and confirmed booking totals, not merely HTTP response times.

## Execution protocol
For each feature:
1. Restate the acceptance criteria.
2. Identify risks and edge cases.
3. Propose tests before production code.
4. Wait for developer review/approval of the test plan when behavior is consequential.
5. Implement the smallest change.
6. Run focused tests, then relevant regression tests.
7. Review the diff for security, correctness, and unnecessary changes.
8. Summarize what changed, commands run, actual results, remaining risks, and AI assistance used.
9. Suggest a truthful commit message and whether the AI co-author trailer is required.

## Deadline
Submission deadline supplied by the developer: 13 December 2026, 10:00 PM India time. Prioritize complete mandatory requirements, correctness, tests, documentation, prompt-history compliance, and submission over optional polish or infrastructure.
