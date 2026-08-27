---
name: project-docs-foundry
description: Use this skill when reverse engineering a repository and creating or updating a complete project documentation site from Project Docs Foundry. It governs repository discovery, evidence tracking, information architecture, golden-reference usage, project branding, MDX generation, diagrams, and end-to-end validation.
---

# Project Docs Foundry skill

## Goal

Turn a target repository plus this documentation shell into a factual, navigable, maintainable site that serves:

1. a developer new to the project;
2. an experienced maintainer;
3. an integrator/operator when applicable;
4. an AI agent that must safely modify the project later.

The workflow must be executable by an agent with little prior project knowledge. Do not rely on unstated documentation expertise.

## Required inputs

- target repository;
- this Project Docs Foundry repository;
- access to source/config/manifests/tests/workflows needed to verify claims.

If a required target-repository area is inaccessible, document the limitation instead of inventing its contents.

## Required reading order

1. target repository instructions (`AGENTS.md`, contributor guides, tool instructions);
2. target README and root manifests/workspace files;
3. `references/operating-model.md`;
4. `references/project-analysis.md`;
5. `references/stack-discovery.md`;
6. `references/project-type-playbook.md`;
7. `references/site-blueprints.md`;
8. `references/execution-artifacts.md`;
9. `references/information-architecture.md`;
10. `golden-reference/README.md`;
11. `references/golden-reference-guide.md`;
12. `references/content-templates.md` and `references/page-quality-standard.md` for selected pages;
13. `references/reader-maturity-review.md`;
14. `references/validation-checklist.md` before completion.

## Mandatory workflow

### 1. Recognize

Inspect repository instructions, manifests, boundaries, entry points, configuration, APIs/commands/events, data, integrations, tests, CI/CD, deployment, observability, and existing docs as applicable.

Output: `.foundry-work/repository-inventory.md`.

### 2. Model and collect evidence

Build `.foundry-work/evidence-ledger.md`. Every material claim intended for publication must map to evidence.

Use Confirmed / Probable / Unknown confidence. Publish Confirmed by default.

### 3. Classify

Use `project-type-playbook.md` to identify primary/secondary project types and real reader groups.

### 4. Design information architecture

Create `.foundry-work/page-plan.md` with reader, question/task, evidence, create/skip decision, and matching golden pattern.

Do not copy the golden navigation wholesale.

### 5. Configure identity

Update `src/config.ts` and target assets. Remove Foundry starter identity from the rendered site. If no deployed canonical URL is evidenced, use `http://localhost:3000` only as the technical `metadataBase` fallback rather than inventing a production URL.

### 6. Author pages

Use:

- repository evidence for facts;
- content templates for required information;
- golden reference for structure, depth, and MDX patterns;
- page-quality standard for completeness.

Keep tutorials, how-to, reference, and explanation distinct when reader needs differ.

### 7. Add diagrams only when useful

State the question each diagram answers. Every node/edge must be evidence-backed.

### 8. Validate

Run `npm run validate:generated`, then typecheck/build/runtime checks when available. Use `validation-checklist.md` and record actual results.

### 9. Correct and revalidate

Do not stop at first failure. Fix concrete causes and rerun until checks pass or a real environment limitation remains.

### 10. Review by reader level

Perform the six-level review below before completion. Treat these as documentation-readiness lenses, not a universal HR hierarchy. For this operational rubric, use: Estagiário → Trainee → Júnior → Pleno → Sênior → Especialista.

## Six-level review

These levels are an operational documentation-review ladder, not a claim about universal company seniority. In particular, **Trainee** is a development-program label in many companies; here it is intentionally placed after Estagiário to represent a reader with slightly more autonomy.

### Estagiário test

Assume the reader knows the programming language but not the repository.

They must be able to answer from docs alone:

- what the project is;
- where to start;
- prerequisites;
- exact first-success steps when the repository actually supports them;
- where major code areas live;
- which evidenced command or check verifies a small change, or why no such command can yet be claimed.

If these are applicable and unclear, documentation is incomplete.

### Trainee test

Assume the reader can follow established engineering practices but still needs explicit repository guidance.

They must be able to:

- reproduce the documented setup without filling gaps by intuition;
- navigate from a user-facing capability to the main code/config/test locations involved;
- complete a guided, low-risk change using documented conventions;
- recognize documented repository gaps or uncertainty instead of improvising around them;
- know which evidence or maintainer-owned source to consult when the docs intentionally cannot make a claim.

### Júnior test

The reader must be able to:

- implement a small change independently without guessing core repository conventions;
- locate configuration and public contracts;
- understand common validation commands;
- know where tests belong and how to run them when evidenced;
- identify the documented boundary between supported behavior and unknown behavior.

### Pleno test

The reader must be able to:

- plan and implement a medium-sized change that crosses more than one relevant module/layer without rediscovering the system from scratch;
- trace an important request, command, event, or data flow end-to-end;
- identify configuration, persistence, integration, and test impacts that are evidenced by the repository;
- choose an appropriate validation strategy for the affected surface;
- recognize likely blast-radius boundaries without assuming undocumented production topology.

### Sênior test

The reader must be able to:

- understand responsibilities and dependency direction;
- identify important flows and failure boundaries;
- distinguish stable contracts from implementation details;
- locate deployment/operation information when it exists;
- detect documented uncertainty instead of false certainty;
- reason about architectural consequences of a substantial change using documented boundaries and contracts.

### Especialista test

The docs must withstand scrutiny for:

- factual traceability;
- contradictions between code/config/prose;
- missing edge cases that are materially evidenced;
- security/privacy leakage;
- architecture diagrams that overclaim;
- cross-system guarantees or operational claims unsupported by evidence;
- maintainability and navigation consistency;
- target-vs-golden contamination;
- reproducibility of commands and checks;
- ability to evolve the documentation without silently eroding evidence quality.

All six reviews must pass for applicable topics. A capability blocked by a real repository limitation may still pass the documentation review only when the limitation is explicit, evidence-backed, and does not invite the reader to guess.

## Output rules

The finished site may contain any justified subset of overview, getting started, configuration, architecture, development, guides, reference, testing, deployment, observability, security, troubleshooting, contributing, ADRs, package/service pages, event/CLI/API references, or stack-specific topics.

A page is optional until evidence and reader need justify it.

## Site integration rules

- project identity: `src/config.ts`;
- target project facts: `content/docs/**/*.mdx`;
- navigation/order: `content/docs/**/meta.json`;
- reusable MDX behavior: `src/mdx-components.tsx` / generic components;
- golden reference: `golden-reference/` — never rendered as target facts by default;
- temporary analysis: `.foundry-work/` — normally excluded from final published repo.

## Completion gate

Completion requires all applicable checks in `references/validation-checklist.md` plus the six-level review. A check that could not run must be reported as not run with the exact reason.
