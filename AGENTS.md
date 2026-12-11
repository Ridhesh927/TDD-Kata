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

## Assessment Source and Requirements Traceability

The original Incubyte assessment PDF is the authoritative acceptance source.

However, the PDF is intentionally excluded from this public GitHub repository due to company confidentiality and policy considerations.

Rules:

- Never expect the assessment PDF to exist in the repository.
- Never create a placeholder or reproduce the original assessment document.
- Use only requirements explicitly supplied or verified by the developer.
- Maintain `docs/REQUIREMENTS_CHECKLIST.md` as the working requirements reference.
- Distinguish confirmed requirements, technical recommendations, assumptions, and unresolved questions.
- Never claim independent verification against the original PDF unless the relevant source was actually available and inspected.
- Ask the developer to clarify consequential ambiguities before implementation.

## Mandatory Agent Initialization

At the beginning of every new development task or agent conversation:

1. Inspect the root `AGENTS.md`.
2. Identify applicable files inside `.agents/rules/`.
3. Identify the relevant workflow or skill.
4. Inspect the current Git branch and working tree.
5. Read `prompts/handoffs/current-project-state.md` if it exists.
6. Inspect relevant existing source files before proposing modifications.

Do not assume previous conversation context is available.

Do not claim an instruction was loaded or followed unless it was actually inspected.

If instructions conflict, explain the conflict and wait for developer clarification.

## Git Operations and Approval Policy

The developer exclusively controls repository history and publishing decisions.

The agent may inspect Git state and recommend Git commands.

The following operations require explicit developer approval for each operation:

- Staging files using `git add`.
- Creating commits using `git commit`.
- Pushing changes using `git push`.
- Creating or deleting branches.
- Rewriting Git history.
- Resetting or cleaning the working tree.

Never interpret approval to implement a feature as approval to commit or push.

Never automatically execute `git add .`.

Before requesting commit approval, report:

1. Changed files.
2. Summary of modifications.
3. Tests actually executed.
4. Actual test results.
5. Outstanding issues.
6. Proposed commit message.
7. Required AI co-author attribution.

Before pushing, independently request approval for the target branch and remote.

Never invent the AI co-author identity or email.

## Change Management

Before substantial modifications:

1. Explain the intended changes.
2. List expected files.
3. Explain implementation risks.
4. Identify the testing strategy.
5. Wait for approval.

Prefer small, isolated and reversible changes.

Do not overwrite existing work or introduce broad refactors without approval.

### API Route Testing Standards

- Use **Jest** as the test runner and assertion framework.
- Use **Supertest** to test Express HTTP routes without starting a real network server.
- Keep the Express application importable independently from the server listener (`app.ts` must not call `listen()`).
- Write integration tests for:
  - HTTP methods and endpoint behavior.
  - Request validation and malformed input.
  - HTTP status codes and response structures.
  - Authentication and authorization.
  - Error handling and edge cases.
  - Database interactions and transaction behavior.
- Use a dedicated PostgreSQL test database for database integration tests. Never run destructive test operations against development or production databases.
- Reset test data between tests using controlled fixtures or transactions where appropriate.
- Mock external services only when necessary; do not mock the database in tests intended to verify persistence or transaction behavior.
- Run tests using documented npm scripts.
- Never claim tests passed unless Jest was actually executed and its output inspected.

**Testing stack:** Jest + Supertest for backend route and integration testing.

## Evidence-Based TDD

For every meaningful behavior:

- Record the acceptance criteria.
- Identify positive, negative and boundary cases.
- Write a meaningful failing test before implementation.
- Run the test and record RED evidence.
- Implement the smallest working solution.
- Run the test and record GREEN evidence.
- Refactor without changing expected behavior.
- Run relevant regression tests.

Never manufacture RED/GREEN evidence.

If the test was written after implementation, do not describe that work as a genuine TDD cycle.

Preserve relevant test output and explain any deviations from the workflow.

## AI Session Preservation and Project Continuity

Maintain these directories:

prompts/
- README.md
- sessions/
- handoffs/
  - current-project-state.md
  - architecture-decisions.md

Rules:

- Preserve complete AI session exports.
- Do not fabricate or reconstruct missing conversation history.
- Preserve original exports unchanged.
- If publication requires redaction, create a separate sanitized copy and record what was redacted.
- Never publish credentials, confidential company information or sensitive personal data.
- Update the current project handoff at the end of meaningful development sessions.
- Update the development log with actual work performed.
- Do not claim an export exists until the actual file has been saved.

## Approved Technical Architecture

Unless explicitly changed by the developer:

Backend:
- Node.js
- TypeScript with strict compiler settings
- Express.js
- PostgreSQL
- Prisma ORM
- Zod

Frontend:
- React
- TypeScript
- Vite
- Tailwind CSS

Testing:
- Vitest
- Supertest
- PostgreSQL integration tests
- k6
- Playwright for critical E2E workflows where time permits

Use npm workspaces.

Do not introduce unnecessary infrastructure, dependencies or architectural abstractions.

## End-of-Task Reporting

At the end of every task, report:

1. Objective and acceptance criteria.
2. Files created or modified.
3. Important technical decisions.
4. Commands executed.
5. Actual test results.
6. Known issues and remaining risks.
7. Current Git status.
8. AI assistance used.
9. Proposed next step.

Do not automatically proceed to another feature.

Do not commit or push without explicit approval.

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
