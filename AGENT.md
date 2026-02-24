# AGENT.md — Project Conventions

## RFC 2119

The keywords "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT",
"SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this
document are to be interpreted as described in [RFC 2119](https://www.ietf.org/rfc/rfc2119.txt).

---

## Git Conventions

Commits MUST follow **Conventional Commits** with a **Gitmoji** prefix.

Format:

```
<emoji> <type>[(scope)]: <description>

[optional body]

[optional footer(s)]
```

| Emoji | Type         | Description                        |
|-------|--------------|------------------------------------|
| ✨    | `feat`       | New feature                        |
| 🩹    | `fix`        | Bug fix                            |
| 📚    | `docs`       | Documentation only                 |
| 🎨    | `style`      | Formatting, whitespace, etc.       |
| ♻️    | `refactor`   | Code restructuring (no feat/fix)   |
| ⚡️    | `perf`       | Performance improvement            |
| 🧪    | `test`       | Adding or updating tests           |
| 🛠️    | `build`      | Build system or dependencies       |
| 🤖    | `ci`         | CI/CD configuration                |
| 🧹    | `chore`      | Maintenance, tooling, etc.         |
| 🚨    | `BREAKING`   | Breaking change (in footer)        |

Examples:

```
✨ feat(auth): add JWT token refresh flow
🩹 fix(api): handle null response from upstream
♻️ refactor(ui): extract Button into shared component
🧪 test(users): add integration tests for signup
```

---

## Library Documentation

When introducing an external library dependency, the agent SHOULD add
the library's git repository as a **git subtree** and use its contents
(README, docs, examples) as documentation context. Subtrees SHOULD be
placed under a top-level `subtrees/` directory, e.g.
`subtrees/<library-name>/`.

```bash
# Adding a library as a subtree
git subtree add --prefix=subtrees/<library-name> <repo-url> <branch> --squash
```

---

## Monorepo Structure

The project MUST be a monorepo managed by **Turborepo** (latest version).

### Top-level layout

```
/
├── apps/           # Runnable applications
├── packages/       # Reusable shared packages
├── subtrees/       # Git subtree checkouts of library repos (documentation)
├── compose.yml     # Local dev infrastructure
├── turbo.json
├── package.json
└── AGENT.md
```

Root `package.json` MUST declare Bun workspaces:

```jsonc
{
  "name": "my-app",
  "private": true,
  "workspaces": ["apps/*", "packages/*"]
}
```

Minimal `turbo.json`:

```jsonc
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**"]
    },
    "dev": {
      "persistent": true,
      "cache": false
    },
    "lint": {},
    "format": {},
    "test": {},
    "typecheck": {
      "dependsOn": ["^build"]
    }
  }
}
```

### `apps/` folder

There MAY be an `apps/` folder. Each subfolder inside it MUST be a
independently runnable application (e.g. `client`, `api`, `workers`,
`storybook`).

Each app SHOULD have a Japanese **two-mora word** nickname appended with
a hyphen. Examples:

| App purpose | Nickname example |
|-------------|-----------------|
| client      | `client-kubi`   |
| api         | `api-kao`       |
| workers     | `workers-yubi`  |
| storybook   | `storybook-hana`|

### `packages/` folder

There MAY be a `packages/` folder. Each subfolder inside it MUST be a
reusable package.

- All workspace packages MUST be scoped under `@my-app/*`
  (e.g. `@my-app/ui`, `@my-app/api-contract-users`).
- Internal dependencies between workspace packages MUST use the
  `"workspace:*"` protocol in `package.json`.
- Packages MAY depend on other packages.
- Packages MUST NOT have cyclic dependencies.
- Packages MUST NOT depend on apps.
- Apps MAY depend on packages.

Example dependency in an app's `package.json`:

```jsonc
{
  "dependencies": {
    "@my-app/ui": "workspace:*",
    "@my-app/api-contract-users": "workspace:*"
  }
}
```

### Package Build Strategy

Internal packages (consumed only within the monorepo) MUST NOT have a
build step. They are consumed as **raw TypeScript** — the consuming app's
bundler handles compilation.

Internal packages SHOULD set the `main` and `types` fields to point
directly at source:

```jsonc
{
  "name": "@my-app/ui",
  "main": "src/index.ts",
  "types": "src/index.ts"
}
```

Packages explicitly intended for **external publication** (outside the
monorepo) MUST use **tsdown** to bundle. A minimal `tsdown.config.ts`:

```ts
import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
});
```

---

## Tooling

| Concern                | Tool        |
|------------------------|-------------|
| Linting                | **oxlint**  |
| Formatting             | **oxfmt**   |
| Dependency management  | **syncpack** (with version groups) |

Example `.syncpackrc.ts`:

```ts
import { defineConfig } from "syncpack";

export default defineConfig({
  versionGroups: [
    {
      label: "Effect ecosystem",
      packages: ["**"],
      dependencies: ["effect", "@effect/*"],
      policy: "sameRange",
    },
    {
      label: "React",
      packages: ["**"],
      dependencies: ["react", "react-dom", "@types/react", "@types/react-dom"],
      policy: "sameRange",
    },
  ],
});
```

### Shared TypeScript Configuration

There MUST be a `packages/tsconfig` package containing shared base
TypeScript configurations. All apps and packages MUST extend from one
of these base configs.

Example `packages/tsconfig/base.json`:

```jsonc
{
  "$schema": "https://json.schemastore.org/tsconfig",
  "compilerOptions": {
    "strict": true,
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "verbatimModuleSyntax": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  }
}
```

Example `packages/tsconfig/react.json`:

```jsonc
{
  "extends": "./base.json",
  "compilerOptions": {
    "jsx": "react-jsx",
    "lib": ["DOM", "DOM.Iterable", "ESNext"]
  }
}
```

Usage in an app or package `tsconfig.json`:

```jsonc
{
  "extends": "@my-app/tsconfig/react.json",
  "compilerOptions": {
    "outDir": "dist"
  },
  "include": ["src"]
}
```

---

## JavaScript / TypeScript Ecosystem

When working within the JavaScript/TypeScript ecosystem the following
rules apply.

### TypeScript

All source files MUST be written in TypeScript. The only exception is
configuration files where a given library does not support TypeScript
configs (e.g. some tools only accept `.js` or `.json` config files).

### Package Manager & Task Runner

The project MUST use the latest version of **Bun** as both the package
manager and task runner.

---

## Environment & Configuration

Backend apps MUST use Effect's `Config` module to read all
configuration values. Environment variables MUST NOT be read directly
via `process.env` or `Bun.env`.

Each app that requires environment variables MUST include a
`.env.example` file listing every required variable with a placeholder
or description. `.env` files MUST be gitignored.

```ts
import { Config, Effect } from "effect";

const AppConfig = Config.all({
  databaseUrl: Config.string("DATABASE_URL"),
  redisUrl: Config.string("REDIS_URL"),
  port: Config.integer("PORT").pipe(Config.withDefault(3000)),
  nodeEnv: Config.literal("development", "production", "test")("NODE_ENV"),
});

const program = Effect.gen(function* () {
  const config = yield* AppConfig;
  // config.databaseUrl, config.port, etc. are fully typed
});
```

Example `.env.example`:

```bash
DATABASE_URL=postgresql://dev:dev@localhost:5432/my_app
REDIS_URL=redis://localhost:6379
PORT=3000
NODE_ENV=development
MASTERPASS=changeme
```

---

## Internal Project Structure (per app / package)

Each app and package SHOULD follow a **domain-driven development**
approach:

```
src/
├── features/
│   ├── <domain-a>/
│   │   ├── components/
│   │   ├── helpers/
│   │   ├── hooks/          # (if applicable)
│   │   ├── schemas/        # (if applicable)
│   │   └── ...
│   ├── <domain-b>/
│   │   ├── components/
│   │   ├── helpers/
│   │   └── ...
│   └── ...
└── shared/                 # cross-domain utilities (OPTIONAL)
```

The `src/features/` folder contains one sub-folder per domain. Each
domain folder contains sub-folders relevant to that domain
(`components`, `helpers`, `hooks`, `schemas`, etc.).

---

## Testing

The project MUST use **Vitest** as the test runner. For testing
effect-based code, **`@effect/vitest`** MUST be used to get native
Effect integration (`it.effect`, `it.live`, etc.).

Test files SHOULD be colocated next to the code they test, using the
`.test.ts` / `.test.tsx` suffix.

```
src/features/users/
├── helpers/
│   ├── validate-email.ts
│   └── validate-email.test.ts
```

Example with `@effect/vitest`:

```ts
import { it, describe } from "@effect/vitest";
import { Effect } from "effect";

describe("UserService", () => {
  it.effect("should create a user", () =>
    Effect.gen(function* () {
      const user = yield* createUser({ name: "Naruto" });
      expect(user.name).toBe("Naruto");
    })
  );

  it.live("should connect to database", () =>
    Effect.gen(function* () {
      const result = yield* healthCheck;
      expect(result).toBe("ok");
    })
  );
});
```

Turborepo `turbo.json` already includes a `test` task. Each app and
package SHOULD define a `test` script in its `package.json`:

```jsonc
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

---

## Frontend Stack

Frontend client apps MUST use:

- **`@tanstack/start`** — framework (latest version)
- **`react`** — UI library (latest version)
- **`@effect-atom/atom-react`** — reactive state management
- **`effect` `HttpClient`** — for making requests to the API

State management with `@effect-atom/atom-react`:

```tsx
import { Atom } from "@effect-atom/atom";
import { useAtom } from "@effect-atom/atom-react";

const countAtom = Atom.make(0);

function Counter() {
  const [count, setCount] = useAtom(countAtom);
  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

Making API requests with `effect` `HttpClient`:

```ts
import { HttpClient, HttpClientRequest } from "effect";
import { Effect } from "effect";

const fetchUsers = Effect.gen(function* () {
  const client = yield* HttpClient.HttpClient;
  const response = yield* client.execute(
    HttpClientRequest.get("/api/users")
  );
  return yield* response.json;
});
```

### Styling

Frontend apps and the `ui` package MUST use **Tailwind CSS** as the
default styling approach.

For complex, dynamic, or type-safe styling needs (e.g. runtime theme
variants, computed styles), **Vanilla Extract** MAY be used alongside
Tailwind.

Both SHOULD be configured in the `ui` package so that consuming apps
inherit a consistent design language.

---

## Backend Stack

API and backend worker apps MUST use:

- **`effect`** — core runtime and utilities
- **`HttpApi`** (from `effect`) — for defining and serving HTTP APIs,
  following effect best practices

### API Contract Packages

For each HTTP API there MUST be an associated contract package located
at `packages/api-contract-<apiname>`. This package:

- MUST be used by both the backend (server) and the frontend (client).
- MUST contain API definitions written with `effect` (schemas, endpoints,
  error types, etc.).
- MUST NOT contain any implementation — only type-level and schema-level
  definitions.

Example contract package (`packages/api-contract-users/src/index.ts`):

```ts
import { HttpApi, HttpApiEndpoint, HttpApiGroup } from "effect";
import { Schema } from "effect";

export class User extends Schema.Class<User>("User")({
  id: Schema.String,
  name: Schema.String,
  email: Schema.String,
}) {}

export class UsersApi extends HttpApiGroup.make("users").pipe(
  HttpApiGroup.add(
    HttpApiEndpoint.get("list", "/users").pipe(
      HttpApiEndpoint.setSuccess(Schema.Array(User))
    )
  ),
  HttpApiGroup.add(
    HttpApiEndpoint.get("getById", "/users/:id").pipe(
      HttpApiEndpoint.setSuccess(User),
      HttpApiEndpoint.setPath(Schema.Struct({ id: Schema.String }))
    )
  )
) {}

export class AppApi extends HttpApi.make("app").pipe(
  HttpApi.addGroup(UsersApi)
) {}
```

Example server implementation (`apps/api-kao/src/features/users/handler.ts`):

```ts
import { UsersApi } from "@my-app/api-contract-users";
import { HttpApiBuilder } from "effect";
import { Effect } from "effect";

export const UsersHandler = HttpApiBuilder.group(AppApi, "users", (handlers) =>
  handlers
    .handle("list", () =>
      Effect.succeed([{ id: "1", name: "Naruto", email: "naruto@konoha.jp" }])
    )
    .handle("getById", ({ path }) =>
      Effect.succeed({ id: path.id, name: "Naruto", email: "naruto@konoha.jp" })
    )
);
```

---

## Database & Caching

### Relational Database

If a relational database is needed, the project MUST use **PostgreSQL**
with **Drizzle** (`drizzle-orm` and `drizzle-kit` v1 or higher — v1 is
currently behind the `beta` tag on npm). In the backend, Drizzle MUST be
used with its effect integration via `drizzle-orm/effect-postgres`.
The packages `@effect/sql-pg` and `pg` MUST also be installed as
required peer dependencies.

Example Drizzle schema (`src/features/users/schema.ts`):

```ts
import { pgTable, text, uuid, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
```

### Migrations

During **development**, `drizzle-kit push` SHOULD be used for fast
schema iteration without generating migration files.

For **production**, `drizzle-kit generate` MUST be used to produce SQL
migration files, and `drizzle-kit migrate` MUST be used to apply them.
Migration files MUST be checked into git.

```bash
# Development: push schema changes directly
bunx drizzle-kit push

# Production: generate and apply migrations
bunx drizzle-kit generate
bunx drizzle-kit migrate
```

### Caching

If caching is needed, the project MUST use **Redis**.

### Database GUI

For each PostgreSQL database using Drizzle, a **Drizzle Gateway** service
MUST be included in `compose.yml` to provide a web-based GUI:

### Local Development Containers

There MUST be a `compose.yml` file at the root of the monorepo to launch
all required infrastructure containers (PostgreSQL, Redis, Drizzle
Gateway, etc.) for local development.

Example `compose.yml`:

```yaml
services:
  postgres:
    image: postgres:17-alpine
    restart: always
    environment:
      POSTGRES_USER: ${POSTGRES_USER:-dev}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:-dev}
      POSTGRES_DB: ${POSTGRES_DB:-my_app}
    ports:
      - "5432:5432"
    volumes:
      - postgres-data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    restart: always
    ports:
      - "6379:6379"
    volumes:
      - redis-data:/data

  drizzle-gateway:
    image: ghcr.io/drizzle-team/gateway:latest
    restart: always
    environment:
      PORT: "4983"
      STORE_PATH: "/app"
      MASTERPASS: ${MASTERPASS}
    ports:
      - "4983:4983"
    volumes:
      - drizzle-gateway:/app

volumes:
  postgres-data:
  redis-data:
  drizzle-gateway:
```

---

## UI / Design System

There MAY be a `ui` package (`packages/ui`) containing reusable UI
components with accompanying **Storybook** stories.

If a `ui` package exists, there SHOULD be a corresponding `storybook`
app (`apps/storybook-<nickname>`) that serves as the **single source of
truth** for the design system. All UI components in the `ui` package
SHOULD have Storybook stories exercising their variants and states.
