# Project documentation validation checklist

## Working artifacts

- [ ] Repository inventory identifies project type(s), readers, boundaries, entry points, interfaces, config, tests, and operations where applicable.
- [ ] Evidence ledger exists and covers every material published claim.
- [ ] Page plan records create/skip decisions with reader need and evidence.

## Evidence

- [ ] Material technical claims are traceable to repository evidence.
- [ ] Unsupported assumptions are omitted or explicitly uncertain.
- [ ] Code/config overrides stale prose when sources conflict.
- [ ] Dependency presence was not treated as proof of active production usage.

## Information architecture

- [ ] Every page serves a concrete reader need.
- [ ] Project type/playbook was used as a decision aid, not copied blindly.
- [ ] Optional sections were not created merely because the golden reference contains them.
- [ ] Tutorial, how-to, reference, and explanation content are separated when reader needs differ.
- [ ] `meta.json` ordering matches intended navigation.

## Golden-reference boundary

- [ ] Golden pages were used only as patterns/quality examples.
- [ ] No Orbit Tasks API facts leaked into active target documentation without independent target evidence.
- [ ] No golden-only commands, routes, ports, env vars, storage, queue, IDs, or topology were copied by convenience.

## Project identity

- [ ] `src/config.ts` contains the target project identity and only known links/URLs.
- [ ] User-facing Project Docs Foundry starter identity is removed from the generated site.
- [ ] `example.com` and starter descriptions are removed from generated configuration/content.

## Page quality

- [ ] Every page satisfies `page-quality-standard.md`.
- [ ] Getting started has an observable first-success check when a runnable path exists.
- [ ] Reference pages derive exact contracts from source evidence.
- [ ] Architecture explains responsibilities/boundaries instead of merely listing folders.
- [ ] Troubleshooting items are symptom-driven and evidence-based.
- [ ] No TODOs or unexplained placeholders remain.

## Technical accuracy

- [ ] Commands exist in manifests/scripts/instructions.
- [ ] File paths exist.
- [ ] Environment variable names are supported by code/config.
- [ ] API/CLI/event/reference contracts match source schemas/declarations/tests.
- [ ] Mermaid diagrams match evidenced components and flow direction.

## Security

- [ ] No real tokens, passwords, cookies, API keys, credentials, private URLs, or personal data were copied.
- [ ] Secret examples use safe placeholders.
- [ ] Internal-only details are omitted when inappropriate for the intended audience.

## Automated/site checks

- [ ] `npm run validate:generated` passes.
- [ ] MDX generation succeeds.
- [ ] Type checking succeeds.
- [ ] Production build succeeds.
- [ ] Navigation pages resolve.
- [ ] Internal links resolve.
- [ ] TOC renders for pages with headings.
- [ ] Mermaid renders where used.
- [ ] Desktop/mobile layouts are usable.
- [ ] Light/dark mode works.

If a runtime check cannot execute because of a real environment limitation, record it as **not run**, not pass.

## Six-level review

### Estagiário
- [ ] Can explain what the project is and where to start.
- [ ] Can follow exact first-success steps when the repository supports them, or clearly understand the evidenced blocker when it does not.
- [ ] Can find major code areas and the evidenced command/check that verifies a small change.

### Trainee
- [ ] Can reproduce the documented setup without inventing missing steps.
- [ ] Can navigate from a capability to its primary code/config/test locations.
- [ ] Can complete a guided low-risk change and knows where documentation stops because evidence stops.

### Júnior
- [ ] Can implement a small change independently without guessing core repository conventions.
- [ ] Can find configuration/public contracts/tests and relevant validation commands.
- [ ] Can distinguish supported behavior from undocumented/unknown behavior.

### Pleno
- [ ] Can plan a medium-sized change spanning the relevant modules/layers.
- [ ] Can trace an important request/command/event/data flow end-to-end.
- [ ] Can identify evidenced integration/configuration/persistence/test impacts and select appropriate validation.

### Sênior
- [ ] Can understand responsibilities, dependency direction, important flows, and failure boundaries.
- [ ] Can distinguish stable contracts from implementation details and see documented uncertainties.
- [ ] Can reason about architectural consequences of substantial changes using documented boundaries.

### Especialista
- [ ] Can trace important claims to evidence.
- [ ] Finds no overclaimed topology/security/guarantees or cross-system behavior.
- [ ] Finds no target-vs-golden contamination.
- [ ] Finds the information architecture maintainable, evolvable, and internally consistent.

A level is not failed merely because the target repository lacks a capability; it fails when the documentation hides the limitation or forces the reader to guess.

