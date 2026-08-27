# Operating model

Project Docs Foundry can be used in two supported layouts.

## Mode A — Standalone documentation repository

Use when the documentation should have its own repository or deployment lifecycle.

```text
xpto/                       target repository (read as evidence)
project-docs-foundry/       documentation repository (write here)
```

Default behavior:

- read `xpto/`;
- modify Project Docs Foundry only;
- do not modify the target repository unless the user explicitly requests integration changes;
- generated project content goes to `project-docs-foundry/content/docs/`;
- project identity goes to `project-docs-foundry/src/config.ts`.

## Mode B — Documentation directory inside target repository

Use when Foundry has been copied into the target repository, for example:

```text
xpto/
├── src/
├── ...
└── docs-site/              Project Docs Foundry copy
```

Default behavior:

- analyze the repository root as target evidence;
- write documentation-site changes under `docs-site/`;
- do not change business/application code merely to make documentation easier.

## Working artifacts

Store temporary analysis in the Foundry root under `.foundry-work/`:

```text
.foundry-work/
├── repository-inventory.md
├── evidence-ledger.md
├── page-plan.md
└── validation.md
```

`.foundry-work/` is gitignored. It supports reasoning and auditability without becoming part of the public documentation.

## Default when layout is ambiguous

If both the target repository and Foundry are clearly identifiable, adapt Foundry in place and treat the other repository as read-only evidence. Ask for clarification only when the output destination cannot be determined safely.
