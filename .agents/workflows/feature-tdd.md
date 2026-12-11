---
description: Start or implement one Incubyte assessment feature using a human-reviewed TDD loop.
---

# Feature TDD Workflow

Use this workflow for one feature only.

1. Read the relevant assessment requirement and identify its exact acceptance criteria.
2. Inspect the existing implementation and tests before editing.
3. List normal, invalid, boundary, authorization, and failure cases.
4. Propose the smallest test set first. Do not write production code yet.
5. Ask the developer to review/approve the test plan.
6. Add the tests and run the focused test command. Report the actual RED result.
7. Propose an implementation plan and files to change.
8. Implement the minimum code needed for GREEN. Keep changes small.
9. Run focused tests and relevant regression tests.
10. Review the diff for correctness, security, maintainability, and scope.
11. Report actual commands/results, unresolved risks, and AI contribution.
12. Suggest a truthful commit message and required co-author trailer.

Do not claim completion if a test was not run. Do not fabricate test failures or results.
