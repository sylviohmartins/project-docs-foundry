# Project Docs Foundry — Agent Instructions

These instructions govern creation of a new project documentation site from this repository.

## Mission

Given a target repository, transform this reusable documentation shell into factual, project-specific documentation. Use the included golden reference to learn **structure and quality**, never to supply target-project facts.

The system has four distinct layers:

1. `src/docs/`, `src/ui/`, `app/` — reusable documentation runtime/shell;
2. `src/config.ts` — target-project identity;
3. `content/docs/` — target-project facts and navigation;
4. `golden-reference/` + `.agents/` — examples, decision rules, and agent workflow.

Do not put target-project behavior into reusable shell components unless the documentation site itself needs that behavior.

## Exact execution order

Do not skip or reorder these phases without a concrete reason.

### Phase 1 — Read instructions

1. Read the target repository's own `AGENTS.md`/contributor instructions first.
2. Read `.agents/skills/project-docs-foundry/SKILL.md`.
3. Read `.agents/skills/project-docs-foundry/references/operating-model.md`.
4. Read `golden-reference/README.md`.

### Phase 2 — Analyze the target repository

Create `.foundry-work/repository-inventory.md` and `.foundry-work/evidence-ledger.md` using `.agents/skills/project-docs-foundry/references/execution-artifacts.md`.

Inspect manifests, workspaces, entry points, configuration, public interfaces, persistence, integrations, tests, CI/CD, deployment, and observability **only where they exist**.

### Phase 3 — Classify and plan

1. Classify the project with `references/project-type-playbook.md`.
2. Identify real readers and their tasks.
3. Create `.foundry-work/page-plan.md`.
4. Select pages only when both reader need and evidence justify them.
5. For every selected page, identify the matching pattern in `golden-reference/`.

### Phase 4 — Configure identity

Update `src/config.ts` with the target project name, description, repository URL, and navigation that are actually known. If the deployed canonical URL is unknown, use `http://localhost:3000` only as a technical `metadataBase` fallback; do not present it as a production URL. Remove Foundry starter identity from the user-facing site.

### Phase 5 — Generate content

1. Replace `content/docs/index.mdx`.
2. Create only approved pages from the page plan.
3. Use `references/content-templates.md` and `references/page-quality-standard.md`.
4. Use `golden-reference/` for shape, depth, and MDX patterns only.
5. Update every required `meta.json`.

### Phase 6 — Validate and correct

Run, when dependencies/environment allow:

```bash
npm run validate:generated
npm run typecheck
npm run build
```

Then inspect navigation, TOC, Mermaid, links, desktop/mobile layout, and light/dark mode. Record results in `.foundry-work/validation.md`.

If anything fails, diagnose, correct, and rerun. Never report a check as passed if it was not executed.

## Evidence rules

Use confidence values:

- **Confirmed** — directly supported by source/config/tests or execution.
- **Probable** — strongly implied but not fully proven.
- **Unknown** — insufficient evidence.

Publish Confirmed facts by default. Label a Probable fact only when it materially helps readers and uncertainty is explicit. Omit Unknown claims.

Additional rules:

- executable code/config beats stale prose when they conflict;
- a dependency alone does not prove an active integration;
- tests prove tested behavior, not production topology;
- `.env.example` may prove names/shapes, never secret values;
- do not invent commands, APIs, status codes, env vars, auth rules, storage, retry semantics, topology, guarantees, SLAs, or operational procedures.

## Golden-reference rule

`golden-reference/` contains the fictional **Orbit Tasks API**. It is not target evidence.

Never copy its project name, routes, commands, ports, env vars, database, queue, response examples, topology, or failure behavior unless independently verified in the target repository.

Before completion, `npm run validate:generated` must pass; it checks known golden-reference leakage and starter placeholders.

## Six-level reader gate

Before the completion gate, review the generated documentation as **Estagiário → Trainee → Júnior → Pleno → Sênior → Especialista** using `.agents/skills/project-docs-foundry/references/reader-maturity-review.md`. These are distinct review lenses; do not merge or skip intermediate levels.

## Completion gate

Do not report completion until every applicable item is true:

- repository inventory exists;
- evidence ledger covers material claims;
- page plan explains what is included and omitted;
- user-facing identity is the target project, not Project Docs Foundry;
- every published page meets `page-quality-standard.md`;
- no unsupported starter page remains;
- no golden-reference facts leaked into active docs;
- commands/paths/contracts are real;
- internal navigation and links resolve;
- generated-content validation passes;
- typecheck/build pass when executable;
- diagrams render when used;
- desktop/mobile and light/dark behavior were reviewed when runtime is available;
- no secrets/private data were copied;
- all six applicable reader-maturity reviews pass.

If an environment limitation prevents a check, record the exact limitation and all checks that did run successfully.
