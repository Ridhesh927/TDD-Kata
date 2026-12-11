---
trigger: glob
globs: "frontend/**/*.ts, frontend/**/*.tsx, frontend/**/*.css"
description: React SPA, Tailwind, accessibility, and API integration conventions.
---

# Frontend Rules

- Use React and Tailwind CSS as required by the assessment.
- Keep API calls in a service/API layer rather than scattering fetch logic through components.
- Keep authentication state and authorization-aware UI predictable; backend authorization remains authoritative.
- Show loading, empty, success, and error states.
- Disable booking for sold-out or already-started events as required, but rely on the backend for final enforcement.
- Show cancellation controls only when cancellation is allowed; the backend remains authoritative.
- Use semantic HTML, keyboard-accessible controls, labels, and responsive layouts.
- Avoid unnecessary component libraries and animation work under the submission deadline.
