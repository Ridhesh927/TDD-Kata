---
description: Review developer-written or AI-assisted changes without taking over implementation.
---

# Review My Changes

Review the current diff and related tests. Do not rewrite files unless explicitly asked.

Return:
1. Critical correctness bugs.
2. Security/authentication/authorization problems.
3. Data integrity and transaction risks.
4. Missing or weak tests.
5. TypeScript/design/maintainability issues.
6. Smallest recommended corrections, with file and line references.
7. Commands the developer should run to verify corrections.

Separate blockers from optional improvements. Be direct. Do not praise code that has material defects. Do not claim tests passed unless you ran them and saw the output.
