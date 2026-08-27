# Project Docs Foundry

Project Docs Foundry is a reusable documentation-site foundation designed for one workflow:

**target repository + reusable docs shell + golden reference + AI-agent workflow → project-specific documentation site**

It reuses and generalizes the documentation experience extracted from the reference repository while intentionally excluding that repository's product/domain code.

## What this repository contains

### 1. Reusable documentation shell

- Next.js + Fumadocs + MDX content loading;
- header, sidebar, mobile navigation, search command menu, TOC, footer;
- light/dark appearance;
- syntax-highlighted code, copy actions, package-manager tabs;
- Mermaid diagrams;
- generic callouts and the minimum UI primitives needed by the docs shell.

### 2. Golden reference

`golden-reference/` contains a complete fictional documentation set for **Orbit Tasks API**. It demonstrates the expected information architecture, page depth, navigation, Mermaid usage, tutorials, how-to guides, references, operations, and troubleshooting.

The golden reference is **not** a source of facts. Agents reuse its patterns and quality bar only. Target facts must come from target-repository evidence.

### 3. AI-agent system

`AGENTS.md` and `.agents/` provide:

- deterministic repository-analysis workflow;
- evidence ledger rules;
- project-type classification;
- information-architecture decisions;
- content templates;
- page quality standard;
- golden-reference usage rules;
- six-level review (Estagiário → Trainee → Júnior → Pleno → Sênior → Especialista);
- validation checklist and contamination guards.

## What is intentionally excluded

- the original application/repository;
- its domain packages and business modules;
- UI registry/registry JSON;
- Blocks gallery;
- component/page preview sandboxes;
- original product documentation;
- original branding assets;
- reverse-engineering reports and migration artifacts.

Those materials were useful to build the Foundry but are not needed to generate documentation for another project.

## Use with a new project

Give an AI agent access to:

1. the target project repository;
2. this Project Docs Foundry repository.

Then instruct it to execute `.agents/prompts/generate-project-docs-foundry.md`.

The required flow is:

```text
TARGET REPOSITORY
      +
PROJECT DOCS FOUNDRY SHELL
      +
GOLDEN REFERENCE
      +
AGENT RULES
      ↓
repository inventory
      ↓
evidence ledger
      ↓
project classification + readers
      ↓
page plan
      ↓
project identity
      ↓
project-specific MDX
      ↓
validation + six-level review
      ↓
FINISHED DOCUMENTATION SITE
```

The agent must **replace** the starter content under `content/docs/`; it must never copy facts from `golden-reference/` unless independently verified in the target repository.

## Validation modes

Install dependencies first:

```bash
npm install
```

Validate the reusable repository itself:

```bash
npm run validate
```

Validate the included golden reference:

```bash
npm run validate:golden
```

After an agent generates target documentation, run:

```bash
npm run validate:generated
npm run typecheck
npm run build
```

`validate:generated` intentionally fails if active documentation still contains starter identity/placeholders or known Orbit Tasks API facts.

## Development

```bash
npm run dev
```

## Repository structure

```text
app/                         Next.js routes for the rendered docs site
content/docs/                Active target-project MDX (starter is intentionally minimal)
golden-reference/            Complete fictional finished-docs example
src/docs/                    Documentation shell extracted/generalized from the base repo
src/ui/                      Minimum UI primitives required by the shell
src/components/              Generic docs helpers (Mermaid, callout, card)
src/config.ts                Active project identity/navigation
src/mdx-components.tsx       MDX rendering contract
src/lib/source.ts            Fumadocs source loader
.agents/                     Agent workflow, playbooks, templates and checks
scripts/validate.mjs         Template/golden/generated structural gates
AGENTS.md                    Mandatory entry point for agents
```

## Success definition

The Foundry succeeds when even an agent with limited project-specific experience can follow explicit instructions to:

- discover facts instead of inventing them;
- decide what should and should not be documented;
- use the golden reference as a pattern without contaminating target docs;
- produce consistent, sufficiently deep pages;
- verify the resulting site and clearly report any check that could not run.
