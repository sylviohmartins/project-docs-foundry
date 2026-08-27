# Generate a project documentation site with Project Docs Foundry

Given a target repository and this Project Docs Foundry repository, create a complete project-specific documentation site.

Follow `.agents/skills/project-docs-foundry/SKILL.md` exactly. Do not rely on implicit documentation expertise.

## Required execution

1. Read target repository instructions and manifests.
2. Create `.foundry-work/repository-inventory.md` and classify the project.
3. Create `.foundry-work/evidence-ledger.md` before authoring project facts.
4. Identify reader groups and create `.foundry-work/page-plan.md`.
5. Read `golden-reference/README.md` and only the golden pages relevant to the selected page plan.
6. Configure target identity in `src/config.ts`.
7. Replace starter content under `content/docs/` with target-specific MDX.
8. Use `content-templates.md` and `page-quality-standard.md` to make every selected page complete.
9. Use the golden reference for layout, depth, navigation, and component patterns only — never as target evidence.
10. Update all `meta.json` navigation.
11. Add Mermaid only for evidence-backed questions/flows.
12. Run `npm run validate:generated`, typecheck, build, and runtime/UI checks when available.
13. Correct failures and rerun.
14. Perform the Estagiário, Trainee, Júnior, Pleno, Sênior, and Especialista reviews defined in the skill, using `references/reader-maturity-review.md`.

## Non-negotiable rules

Never invent commands, paths, APIs, event names, environment variables, ports, status codes, security behavior, databases, queues, retry/ordering semantics, deployment topology, SLAs, guarantees, or operational procedures.

Never copy Orbit Tasks API facts from `golden-reference/` unless independently verified in the target repository.

Do not publish generic filler for a section that lacks evidence or reader need.

## Completion report

Report:

- target project classification and readers;
- architecture/system model discovered;
- pages created and skipped, with reasons;
- material uncertainties;
- validation commands and actual results;
- six-level review results (Estagiário, Trainee, Júnior, Pleno, Sênior, Especialista);
- any real remaining limitation.
