# Execution artifacts

Create these as temporary working artifacts while documenting a target repository. They may live in `.foundry-work/` and should normally not be published with the final documentation site.

## 1. Repository inventory

```md
# Repository inventory

- Primary project type:
- Secondary project types:
- Primary readers:
- Root manifests:
- Entry points:
- Applications/packages/modules:
- Public interfaces:
- Configuration sources:
- Storage/integrations:
- Tests:
- CI/CD:
- Deployment/operations:
- Existing docs:
```

## 2. Evidence ledger

```md
| Claim/topic | Evidence file(s) | Confidence | Planned page | Verification |
| --- | --- | --- | --- | --- |
| | | Confirmed / Probable / Unknown | | |
```

Use exact file paths. For important commands/contracts, record whether they were executed or only statically verified.

## 3. Page plan

```md
| Page | Reader | Reader question/task | Evidence available | Create? | Golden pattern |
| --- | --- | --- | --- | --- | --- |
| Overview | newcomer | What is this system? | ... | yes | overview |
```

Every `yes` requires both a reader need and enough evidence. Every likely section marked `no` should have a short reason.

## 4. Validation record

```md
| Check | Command/method | Result | Notes |
| --- | --- | --- | --- |
| Generated-content guard | npm run validate:generated | pass/fail | |
| Typecheck | npm run typecheck | pass/fail/not run | |
| Production build | npm run build | pass/fail/not run | |
| Browser review | manual/automation | pass/fail/not run | |
```

Do not convert `not run` into `pass`.
