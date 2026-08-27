# Stack discovery guide

Use this guide only to locate likely evidence. File names are signals, not proof of architecture.

## Java / Kotlin

Inspect:

- `pom.xml`, `build.gradle`, `build.gradle.kts`, `settings.gradle*`;
- `src/main/java`, `src/main/kotlin`, `src/test/*`;
- `application.yml`, `application.yaml`, `application.properties`;
- Spring `@SpringBootApplication`, controllers/routes, configuration properties, security config;
- Flyway/Liquibase migrations;
- Docker/Kubernetes/CI files.

Do not infer Spring usage from Java alone or production infrastructure from dependencies.

## Node.js / TypeScript / JavaScript

Inspect:

- `package.json` scripts/dependencies;
- `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `bun.lock*`;
- workspaces, `turbo.json`, `nx.json`;
- `tsconfig*.json`;
- framework configs (`next.config.*`, `vite.config.*`, Nest/Express/Fastify entry points);
- route handlers, exported package entry points, config readers, tests.

## Python

Inspect:

- `pyproject.toml`, `requirements*.txt`, `Pipfile`, `poetry.lock`, `uv.lock`;
- `src/`, package modules, `__main__.py`;
- FastAPI/Flask/Django route definitions when present;
- settings/config modules;
- Alembic/Django migrations;
- `pytest` config/tests;
- packaging/release workflows.

## Go

Inspect:

- `go.mod`, `go.sum`;
- `cmd/*/main.go`, root `main.go`;
- `internal/`, `pkg/` when present;
- HTTP/RPC handlers, interfaces, adapters;
- configuration loading;
- migrations, tests, Makefiles, CI/deploy files.

## .NET

Inspect:

- `.sln`, `.csproj`, `Directory.Build.*`;
- `Program.cs`, startup/configuration code;
- `appsettings*.json`;
- controllers, minimal API mappings, hosted services;
- EF migrations/context;
- tests and publish/deployment workflows.

## Rust

Inspect:

- `Cargo.toml`, `Cargo.lock`;
- `src/main.rs`, `src/lib.rs`, workspace members;
- public modules/traits;
- framework routes when present;
- config, migrations, tests, CI/release files.

## Frontend applications

Inspect:

- application entry point and framework config;
- route tree/router definitions;
- feature/module boundaries;
- state management and data-fetching layers;
- environment/config exposure rules;
- build/test/e2e configuration;
- deployment platform config when present.

## Infrastructure / platform signals

Inspect when present:

- `Dockerfile*`, `docker-compose*.yml`;
- `.github/workflows/`, GitLab/Jenkins/CircleCI configs;
- Kubernetes YAML, Helm charts, Kustomize;
- Terraform/OpenTofu, Pulumi, CloudFormation/CDK;
- deployment platform files;
- monitoring/logging/health-check config.

Presence proves only that the file/config exists. Determine whether it is current and used before describing it as the production path.

## Unknown stack

If the stack is unfamiliar:

1. identify manifests and lockfiles;
2. identify entry points referenced by build/run scripts;
3. trace imports/calls from those entry points;
4. locate tests and CI commands;
5. use repository-native instructions;
6. do not map unfamiliar concepts onto a known framework by analogy.
