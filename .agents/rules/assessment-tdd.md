---
trigger: always_on
description: Assessment compliance and test-first workflow for all project changes.
---

# Assessment TDD Rules

- The supplied Incubyte assessment PDF is authoritative.
- Do not implement a feature before proposing its acceptance criteria and tests.
- For each behavior, demonstrate a real RED test before the implementation, then GREEN, then refactor.
- Do not fake RED/GREEN evidence or change assertions merely to make tests pass.
- Tests must assert observable behavior and meaningful outcomes, not implementation details.
- Add tests for invalid input, authorization boundaries, ownership, time boundaries, and failure paths.
- Booking/cancellation tests must verify inventory consistency and duplicate cancellation behavior.
- Never state that tests pass unless they were actually executed and the output was inspected.
- Keep a concise development log, but do not use it as a substitute for raw AI conversation exports required in `prompts/`.
