# Reader maturity review

Use this reference to review generated documentation through six distinct reader lenses. The labels are operational review personas, not a universal HR hierarchy.

## Operational order

For Project Docs Foundry, use:

**Estagiário → Trainee → Júnior → Pleno → Sênior → Especialista**

`Trainee` is placed after `Estagiário` only to model increasing autonomy in this rubric. In real organizations, trainee programs vary and are not a standardized engineering seniority.

## Why six lenses exist

Each level is meant to catch a different documentation failure:

| Lens | Primary failure it should catch |
| --- | --- |
| Estagiário | missing orientation and first-success path |
| Trainee | hidden setup/navigation gaps that require intuition |
| Júnior | missing conventions/contracts needed for independent small changes |
| Pleno | missing cross-module flow, impact, and validation guidance |
| Sênior | weak architectural boundaries, failure reasoning, and contract separation |
| Especialista | unsupported claims, contradictions, security leakage, overclaim, and long-term maintainability issues |

## Review protocol

For every level:

1. assume the reader has the capability described below but no undocumented knowledge of the repository;
2. choose one realistic task supported by repository evidence;
3. navigate using the generated docs first;
4. note every point where the reader would have to guess;
5. classify each gap as documentation defect, repository limitation, or intentionally out-of-scope knowledge;
6. fix documentation defects and re-run the level;
7. do not fix repository limitations by inventing commands or behavior.

## Estagiário

Task profile: orient, set up, locate, and verify a minimal supported action.

Pass when the reader can understand purpose, prerequisites, major locations, first-success path, and basic validation without unsupported assumptions.

## Trainee

Task profile: reproduce the setup and perform a guided low-risk change.

Pass when the reader can connect capability → implementation area → configuration/tests, follow documented conventions, and recognize where a repository gap requires escalation rather than improvisation.

## Júnior

Task profile: independently implement a small localized change.

Pass when the reader can find contracts, configuration, tests, validation, and repository conventions without reverse engineering the repository again.

## Pleno

Task profile: implement a medium change touching multiple relevant layers/modules.

Pass when the reader can trace the relevant flow end-to-end, understand evidenced side effects/dependencies, identify affected tests/config/integrations, and choose suitable validation.

## Sênior

Task profile: design or review a substantial change.

Pass when the reader can reason from documented responsibilities, dependency direction, stable contracts, failure boundaries, operational context, and explicit uncertainty.

## Especialista

Task profile: audit the documentation and system model for correctness and longevity.

Pass when claims are traceable, contradictions are visible/resolved, diagrams do not overclaim, secrets/private details are absent, cross-system guarantees are evidence-backed, golden-reference contamination is absent, and the information architecture can evolve safely.

## Final rule

All six applicable lenses must pass. If a target-repository defect blocks a reader task, the documentation can still pass only when it names the blocker precisely, shows the supporting evidence, and avoids presenting a guessed workaround as fact.
