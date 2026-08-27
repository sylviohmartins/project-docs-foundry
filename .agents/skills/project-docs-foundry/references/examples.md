# Examples

## Evidence-first architecture statement

Weak:

> The application uses PostgreSQL for production storage.

Strong when only a dependency is present:

> The repository contains a PostgreSQL client dependency, but the inspected files do not establish the production datastore. Production storage is therefore not documented here.

Strong when configuration and adapters confirm it:

> The API persists records through the PostgreSQL adapter configured in `src/server/db/...`; local setup uses the connection variable declared by the configuration schema.

## Conditional page selection

A small TypeScript CLI may need:

- Overview
- Installation
- Commands reference
- Configuration
- Development
- Contributing

It probably does not need deployment, observability, or distributed-system architecture pages unless repository evidence supports them.

## Diagram criterion

Create a sequence diagram only when it clarifies an evidenced interaction such as:

```text
Client -> API route -> service -> repository -> database
```

Do not add a system-context diagram merely to decorate an overview.

## Documentation shell reference

Use the reusable documentation shell in this repository to learn platform mechanics such as:

- config placement;
- `meta.json` ordering;
- nested navigation;
- callouts;
- tabs;
- Mermaid;
- code blocks;
- reference tables;
- troubleshooting structure.

The reusable shell is an implementation reference only; it is never evidence about the target repository.
