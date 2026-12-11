---
trigger: always_on
description: AI co-authorship commit message format for git commits.
---

# Git AI Co-Authorship Rule

- For every commit where AI assistance was used, include the AI co-author trailer at the end of the commit message, preceded by two empty lines:

```text
<type>: <subject>

<body describing AI usage and manual work>


Co-authored-by: <AI Tool Name> <AI@users.noreply.github.com>
```

- Never stage, commit, or push without explicit developer approval.
