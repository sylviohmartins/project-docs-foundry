# Information architecture

Use reader need plus evidence to choose pages. Do not copy every possible section into every project.

## Decision table

| Section | Create when | Skip when |
| --- | --- | --- |
| Overview | Almost always; purpose and major boundaries are known. | Project is a tiny single-purpose artifact where README is sufficient. |
| Getting started | There is a supported local install/run path. | No consumer-run workflow exists. |
| Configuration | Users must set flags, files, or environment variables. | No user-facing configuration exists. |
| Architecture | There are multiple meaningful modules, services, layers, or flows. | Structure is trivial and a short overview is clearer. |
| Development | Maintainers need local commands, conventions, generation, debugging, or repository navigation. | Repository is not maintained by consumers and README covers everything. |
| API/reference | There is a stable public API, CLI, config contract, events, or library surface. | No externally consumed contract exists. |
| Testing | Test commands, categories, fixtures, or environment requirements matter to contributors. | Tests are trivial and fully covered in contributing guidance. |
| Deployment | Deployment is supported and evidence exists. | Deployment topology cannot be verified or is intentionally external. |
| Observability | Logs, metrics, traces, health checks, dashboards, or runbooks exist. | No operational interface is observable from the repository. |
| Security | Authentication, authorization, secret handling, threat boundaries, or security workflows need explanation. | Only generic security advice would be possible. |
| Troubleshooting | Recurring, evidenced failure modes or diagnostics exist. | No concrete failure modes are known. |
| ADRs | Durable architecture decisions must be preserved. | The content is a temporary implementation note. |

## Diataxis placement

- **Tutorial**: guided first success, learning-oriented.
- **How-to**: complete one practical task.
- **Reference**: exact commands, API contracts, environment variables, configuration.
- **Explanation**: architecture, rationale, trade-offs, concepts.

Do not combine unrelated reader needs in one large page merely to reduce file count.

## Navigation rules

- Keep the most common first-run path near the top.
- Put reference after task-oriented onboarding unless the project is reference-first (for example, an SDK).
- Keep nesting shallow unless the repository genuinely has multiple subdomains.
- Use `meta.json` to make ordering explicit.
- Page titles should describe reader intent rather than mirror filenames mechanically.
