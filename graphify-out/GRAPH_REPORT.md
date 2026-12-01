# Graph Report - request-bin  (2026-11-17)

## Corpus Check
- Corpus is ~8,737 words - fits in a single context window. You may not need a graph.

## Summary
- 479 nodes · 756 edges · 27 communities (21 shown, 6 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 118,174 input · 0 output

## Community Hubs (Navigation)
- Web Server & JWT Auth
- Frontend API Client
- sqlc Database Queries
- Rebase Workflow CI
- Container Build CI
- Server Bootstrap & Init
- TS App Config
- Dependabot Config
- Project Docs & Architecture
- TS Node Config
- sqlc Codegen Config
- Frontend Dev Dependencies
- Postgres Docker Compose
- ESLint Setup
- Frontend Package Manifest
- Gzip & DB Seeding
- Frontend Runtime Deps
- sqlc CopyFrom Iterators
- Vite Build Config
- Qodana Lint Config
- NPM Scripts
- pnpm Workspace
- TS Root Config
- React Types
- Vite Logo Asset
- React Logo Asset
- Go Module

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 20 edges
2. `Queries` - 19 edges
3. `compilerOptions` - 18 edges
4. `MustGetDatabase()` - 12 edges
5. `with` - 11 edges
6. `handleRequest()` - 10 edges
7. `New()` - 10 edges
8. `with` - 9 edges
9. `@tanstack/react-router` - 8 edges
10. `go` - 8 edges

## Surprising Connections (you probably didn't know these)
- `Frontend index.html (request-bin-fe)` --implements--> `React + TypeScript Vite Frontend`  [INFERRED]
  frontend/index.html → README.md
- `React + TypeScript + Vite Template` --conceptually_related_to--> `React + TypeScript Vite Frontend`  [INFERRED]
  frontend/README.md → README.md
- `main()` --calls--> `RunMigrations()`  [EXTRACTED]
  cmd/web/main.go → migrations.go
- `main()` --calls--> `InitUsers()`  [EXTRACTED]
  cmd/web/main.go → pkg/authentication/createAuthUsers.go
- `main()` --calls--> `InitKeys()`  [EXTRACTED]
  cmd/web/main.go → pkg/authentication/createJwtKeys.go

## Import Cycles
- 4-file cycle: `frontend/src/api/auth.ts -> frontend/src/api/client.ts -> frontend/src/router.tsx -> frontend/src/api/index.ts -> frontend/src/api/auth.ts`
- 4-file cycle: `frontend/src/api/client.ts -> frontend/src/router.tsx -> frontend/src/api/index.ts -> frontend/src/api/getRequests.ts -> frontend/src/api/client.ts`
- 5-file cycle: `frontend/src/api/client.ts -> frontend/src/router.tsx -> frontend/src/pages/ViewRequests.tsx -> frontend/src/components/RequestDetails.tsx -> frontend/src/api/getHeaders.ts -> frontend/src/api/client.ts`
- 5-file cycle: `frontend/src/api/client.ts -> frontend/src/router.tsx -> frontend/src/pages/ViewRequests.tsx -> frontend/src/components/RequestDetails.tsx -> frontend/src/api/getQueryParams.ts -> frontend/src/api/client.ts`
- 5-file cycle: `frontend/src/api/auth.ts -> frontend/src/api/client.ts -> frontend/src/router.tsx -> frontend/src/pages/ViewRequests.tsx -> frontend/src/api/index.ts -> frontend/src/api/auth.ts`
- 5-file cycle: `frontend/src/api/client.ts -> frontend/src/router.tsx -> frontend/src/pages/ViewRequests.tsx -> frontend/src/api/index.ts -> frontend/src/api/getRequests.ts -> frontend/src/api/client.ts`
- 5-file cycle: `frontend/src/api/auth.ts -> frontend/src/api/client.ts -> frontend/src/router.tsx -> frontend/src/pages/Login.tsx -> frontend/src/api/index.ts -> frontend/src/api/auth.ts`
- 5-file cycle: `frontend/src/api/client.ts -> frontend/src/router.tsx -> frontend/src/pages/Login.tsx -> frontend/src/api/index.ts -> frontend/src/api/getRequests.ts -> frontend/src/api/client.ts`

## Hyperedges (group relationships)
- **Request Bin Architecture Stack** — readme_go_echo_backend, readme_react_vite_frontend, readme_postgresql_storage, readme_jwt_authentication [EXTRACTED 1.00]

## Communities (27 total, 6 thin omitted)

### Community 0 - "Web Server & JWT Auth"
Cohesion: 0.07
Nodes (10): CurrKey, JwtClaims, Conf, CustomRoutes, TlsConf, GenJwt(), getCurrentKey(), VerifyJwt() (+2 more)

### Community 1 - "Frontend API Client"
Cohesion: 0.08
Nodes (36): react@^19.3.1, @tanstack/react-router@^1.170.46, checkAuth(), login(), LoginRequest, apiClient, GetHeaders(), Header (+28 more)

### Community 2 - "sqlc Database Queries"
Cohesion: 0.09
Nodes (14): CreateHeadersParams, CreateKeyParams, CreateQueryParametersParams, CreateRequestParams, CreateUserParams, DBTX, GetRequestsPagedParams, JwtKey (+6 more)

### Community 3 - "Rebase Workflow CI"
Cohesion: 0.05
Nodes (37): cancel-in-progress, group, REPO, jobs, rebase, name, on, push (+29 more)

### Community 4 - "Container Build CI"
Cohesion: 0.06
Nodes (30): concurrency, permissions, runs-on, steps, cancel-in-progress, group, jobs, build (+22 more)

### Community 5 - "Server Bootstrap & Init"
Cohesion: 0.11
Nodes (20): main(), RunMigrations(), createPassword(), genPassword(), InitUsers(), VerifyPassword(), InitKeys(), MustGetConfig() (+12 more)

### Community 6 - "TS App Config"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection, moduleResolution (+13 more)

### Community 7 - "Dependabot Config"
Cohesion: 0.09
Nodes (21): default-days, semver-major-days, semver-minor-days, semver-patch-days, applies-to, patterns, applies-to, patterns (+13 more)

### Community 8 - "Project Docs & Architecture"
Cohesion: 0.12
Nodes (21): Frontend index.html (request-bin-fe), #root Mount Element, React Compiler, Type-aware ESLint Configuration, React + TypeScript + Vite Template, REST API Endpoints, cmd/web/main.go Entrypoint, Env Var / YAML Configuration (+13 more)

### Community 9 - "TS Node Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+11 more)

### Community 10 - "sqlc Codegen Config"
Cohesion: 0.12
Nodes (16): go, emit_empty_slices, emit_json_tags, json_tags_case_style, out, overrides, package, sql_package (+8 more)

### Community 11 - "Frontend Dev Dependencies"
Cohesion: 0.13
Nodes (15): devDependencies, autoprefixer@^10.6.2, postcss@^8.5.32, @tanstack/router-devtools@^1.167.2, @types/node@^26.6.6, @types/react-dom@^19.3.0, @types/react-syntax-highlighter@^15.5.13, typescript@~7.0.2 (+7 more)

### Community 12 - "Postgres Docker Compose"
Cohesion: 0.14
Nodes (13): POSTGRES_PASSWORD, POSTGRES_USER, container_name, environment, image, ports, restart, volumes (+5 more)

### Community 13 - "ESLint Setup"
Cohesion: 0.15
Nodes (12): eslint@^10.14.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.7, globals@^17.14.0, typescript-eslint@^8.72.1, eslint, @eslint/js (+4 more)

### Community 14 - "Frontend Package Manifest"
Cohesion: 0.17
Nodes (11): tailwindcss@^4.3.3, @tailwindcss/postcss@^4.3.3, engines, node, name, packageManager, private, type (+3 more)

### Community 15 - "Gzip & DB Seeding"
Cohesion: 0.20
Nodes (3): CheckAndDecompressGzip(), decompressGzip(), isGzipEncoded()

### Community 16 - "Frontend Runtime Deps"
Cohesion: 0.22
Nodes (9): dependencies, ky@^2.2.0, react-dom@^19.3.1, react-syntax-highlighter@^16.1.2, @uiw/react-json-view@2.0.0-alpha.44, ky, react-dom, react-syntax-highlighter (+1 more)

### Community 18 - "Vite Build Config"
Cohesion: 0.29
Nodes (6): @tailwindcss/vite@^4.3.3, vite@^8.3.5, @vitejs/plugin-react@^6.1.2, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 19 - "Qodana Lint Config"
Cohesion: 0.29
Nodes (6): include, name, linter, profile, name, version

### Community 20 - "NPM Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 21 - "pnpm Workspace"
Cohesion: 0.40
Nodes (4): allowBuilds, esbuild, minimumReleaseAge, onlyBuiltDependencies

## Knowledge Gaps
- **12 isolated node(s):** `github.com/kingsukhoi/request-bin`, `Gzip Request Body Decompression`, `Docker Compose Setup`, `cmd/web/main.go Entrypoint`, `helpers/seedDb Migration Runner` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 210 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@tanstack/react-router` connect `Frontend API Client` to `Frontend Package Manifest`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **What connects `github.com/kingsukhoi/request-bin`, `Gzip Request Body Decompression`, `Docker Compose Setup` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Web Server & JWT Auth` be split into smaller, more focused modules?**
  _Cohesion score 0.06875 - nodes in this community are weakly interconnected._
- **Why does `handleRequest()` connect `Server Bootstrap & Init` to `Web Server & JWT Auth`, `sqlc Database Queries`, `Gzip & DB Seeding`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `Frontend API Client` be split into smaller, more focused modules?**
  _Cohesion score 0.07764876632801161 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `Frontend Dev Dependencies` to `Vite Build Config`, `ESLint Setup`, `Frontend Package Manifest`, `React Types`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **Should `sqlc Database Queries` be split into smaller, more focused modules?**
  _Cohesion score 0.09468599033816426 - nodes in this community are weakly interconnected._