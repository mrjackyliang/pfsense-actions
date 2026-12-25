# PROJECT_RULES.md

## Project Identity

### Name and Description

- **Project name:** pfSense Actions (`pfsense-actions`)
- **Description:** Trigger a few scoped pfSense actions over HTTP, without handing
  anyone a shell. The canonical text lives in `project.description` in
  `nova.config.json`.
- **Primary languages:** TypeScript and CSS
- **Frameworks / runtimes:** Node.js with Express and `better-sqlite3`, SSH through
  `node-ssh`, a React console built with Vite, Docusaurus with
  `@cbnventures/docusaurus-preset-nova`, and Docker with s6-overlay

### Repository URL

- **URL:** https://github.com/mrjackyliang/pfsense-actions

## Repository Structure

### Repository Layout

```text
pfsense-actions/
├── .changelog/        — Pending changelog fragments
├── .github/           — Nova-generated workflows and issue templates
├── apps/
│   ├── api/           — Express service and React operations console
│   └── docs/          — Docusaurus documentation site
├── packages/
│   └── docker/        — Docker image manifest and Nova-generated s6 rootfs
├── assets/            — Project-owned supporting assets for Nova integrations
├── conventions/       — Nova-generated coding conventions
├── scripts/           — Root maintenance and Nova-linking scripts
├── tests/             — Root project-contract tests
├── AGENTS.md          — Nova-generated Codex instructions
├── CLAUDE.md          — Nova-generated Claude Code instructions
├── Dockerfile         — Nova-generated multi-stage image build
├── compose.yml        — Nova-generated Docker Compose deployment
├── nova.config.json   — Nova project, workspace, environment, and workflow configuration
├── package.json       — Root workspace manifest
├── PROJECT_RULES.md   — Repository operating contract
└── VISION.md          — Product intent and scope
```

### Source Structure

- `apps/api/src/` — Service entry point and Express assembly.
  - `lib/` — Shared service logic: caller access, authentication, SQLite state and
    encrypted secrets, the pfSense SSH adapter, schemas, logging, notifications, and
    portable backup.
  - `lib/notifiers/` — One project-owned adapter per notification service.
  - `routes/` — Express route modules, one per surface (actions, setup and sign-in,
    account security, tokens, console, notifications, backup, and static console files).
  - `web/` — React operations console; `web/styles/` holds its stylesheets and
    `web/public/` and `web/assets/` its static files.
  - `types/` — Type declarations mirroring `lib/`, `routes/`, `web/`, and `tests/`.
  - `tests/` — Vitest suites for `lib/`, `routes/`, and `web/`.
- `apps/docs/docs/` — Documentation pages grouped into getting started, API, console,
  operations, and reference.
- `packages/docker/rootfs/` — s6-overlay services and container init scripts, generated
  from `packages/docker/manifest.json`.

### Key Files

| File                                     | Purpose                                                                                                                                                                | When to modify                                                 |
|------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------|
| `nova.config.json`                       | Workspaces, environment variables, workflows, artifacts, ignore-file patterns, and issue-template questions                                                            | Changing any of those through `nova utility configure`         |
| `packages/docker/manifest.json`          | Source for the generated `Dockerfile`, `compose.yml`, and `packages/docker/rootfs/`: pinned images, Compose volume, service, state environment, and legacy state paths | Changing the image, volume, service, or container state layout |
| `apps/api/src/server.ts`                 | Assembles state, middleware, and route modules; sets the trusted-proxy check and listening port                                                                        | Changing middleware order or route registration                |
| `apps/api/src/routes/actions.ts`         | Public action routes, their scopes, compatibility aliases, and action rate limit                                                                                       | Adding or changing an action                                   |
| `apps/api/src/lib/api.ts`                | The pfSense SSH adapter and its fixed commands                                                                                                                         | Changing how an action runs on pfSense                         |
| `apps/api/src/lib/schema.ts`             | Zod schemas for environment, requests, and command output                                                                                                              | Changing any input or output contract                          |
| `apps/api/src/lib/access.ts`             | Decides whether a caller is a console session or a scoped token, and checks CSRF                                                                                       | Changing authentication or authorization                       |
| `apps/api/src/lib/state.ts`              | SQLite store, schema migration, state layout, and encrypted controller secrets                                                                                         | Changing persisted state                                       |
| `apps/api/src/lib/backup.ts`             | Portable export document format and one-use confirmation grants                                                                                                        | Changing what export and import carry                          |
| `apps/api/src/lib/notifiers/registry.ts` | Maps each stored notification service to its adapter                                                                                                                   | Adding a notification service                                  |
| `apps/api/mock-api.mts`                  | In-memory API the console uses under `npm run mock`                                                                                                                    | Changing a console API response shape                          |

## Build and Tooling

### Prerequisites

| Tool                    | Version source                             | Purpose                                                                             |
|-------------------------|--------------------------------------------|-------------------------------------------------------------------------------------|
| Node.js                 | `engines` in `package.json`                | Runs Nova, the service, and the docs site                                           |
| npm                     | `packageManager` in `package.json`         | Installs workspaces and runs scripts                                                |
| Docker with Compose     | `packages/docker/manifest.json` image pins | Builds and runs the container                                                       |
| pfSense with SSH access | —                                          | Opt-in end-to-end verification against a disposable or explicitly approved firewall |

### Commands

Run from the repository root unless a row names a workspace.

| Command                                            | What it does                                                                                                                                                    |
|----------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `npm run dev`                                      | Runs the API with `tsx watch` and the Vite console, plus the docs dev server                                                                                    |
| `npm run prod`                                     | Starts the built API and serves the built docs                                                                                                                  |
| `npm run check`                                    | Runs root lint, type checks, and tests, then each workspace `check` (API lint, types, tests, and coverage; docs lint, types, and tests; `docker build --check`) |
| `npm run build`                                    | Transpiles the API and builds the console into `apps/api/build/admin`, builds the docs, and builds the Compose image                                            |
| `npm run deploy`                                   | Runs only the root `deploy:container` script; no workspace defines `deploy`, so it does not run `check` or `build` first                                        |
| `npm run deploy:container`                         | Runs `docker compose up --build --detach`                                                                                                                       |
| `npm run clean`                                    | Removes workspace build output                                                                                                                                  |
| `npm run changelog`                                | Runs `nova utility changelog`                                                                                                                                   |
| `npm run recipes`                                  | Runs every enabled Nova recipe                                                                                                                                  |
| `npm run mock --workspace pfsense-actions-app-api` | Serves the console with Vite against the in-memory mock API                                                                                                     |
| `npm run i18n --workspace pfsense-actions-docs`    | Syncs and checks docs translations                                                                                                                              |

### Environment Variables

Variables are declared in `environment` in `nova.config.json`; the `.env.sample` files
are generated from it. None is required to start the service.

| Variable                                                 | Required | Sensitive | Purpose                                                                                                                               |
|----------------------------------------------------------|----------|-----------|---------------------------------------------------------------------------------------------------------------------------------------|
| `PUID`, `PGID`                                           | No       | No        | Numeric identity the container drops the API to (default `1000`)                                                                      |
| `TZ`                                                     | No       | No        | Container time zone (default `UTC`)                                                                                                   |
| `ADMIN_WEBAUTHN_RP_NAME`                                 | No       | No        | Passkey relying-party display name (default `pfSense Actions`)                                                                        |
| `DATA_DIRECTORY`                                         | No       | No        | State root holding `database/` and `keys/`; defaults to `.data` in the working directory, and the container init sets it to `/config` |
| `NOVA_DATABASE_DIRECTORY`, `NOVA_INSTALLATION_KEY_FILE`  | No       | No        | Database directory and key file overrides, set by the container init                                                                  |
| `LOG_LEVEL`                                              | No       | No        | Log verbosity                                                                                                                         |
| `PFSENSE_SSH_IP`, `PFSENSE_SSH_PORT`, `PFSENSE_USERNAME` | No       | No        | Deprecated: seed the connection only while none is saved, and log a warning at every start                                            |
| `PFSENSE_PASSWORD`, `PFSENSE_PRIVATE_KEY`                | No       | Yes       | Deprecated SSH secrets with the same seeding behavior                                                                                 |

The administrator account is created only on the console's first-run setup screen, never
from environment values or files. The database encryption key is generated into the data
volume, and no variable supplies one.

## Workspace Rules

### Workspace Inventory

| Workspace           | Package                       | Role    | Policy    | Responsibility                                                            |
|---------------------|-------------------------------|---------|-----------|---------------------------------------------------------------------------|
| `./`                | `pfsense-actions-project`     | project | freezable | Root orchestration, project-contract tests, and the Compose deploy script |
| `./apps/api`        | `pfsense-actions-app-api`     | app     | trackable | Express service and React operations console                              |
| `./apps/docs`       | `pfsense-actions-docs`        | docs    | freezable | Documentation site                                                        |
| `./packages/docker` | `pfsense-actions-tool-docker` | tool    | freezable | Docker image manifest, generated rootfs, and image check and build        |

### Versioning and Release Model

`pfsense-actions-app-api` is the only trackable workspace and carries the release
version and `CHANGELOG.md`; the freezable workspaces stay unversioned. The version
strategy, lock-step setting, and changelog workspace order live under `settings` in
`nova.config.json`.

### Manifest and Configuration Rules

- Change Docker image pins, the Compose volume, the service definition, and container
  state paths in `packages/docker/manifest.json`, then regenerate with
  `nova recipe docker sync-image`. `packages/docker/generated-files.json` lists the
  rootfs files that recipe owns.
- Declare `.gitignore` and `.dockerignore` patterns under `ignoreFiles` in
  `nova.config.json`.
- Keep the issue templates' "Affected Area" options in `nova.config.json` in step with
  the product's areas.

### Naming Conventions

<!-- Record repository-specific naming rules that are not already owned by conventions/*.md. Write a user-approved departure as "Exception to conventions/<file>.md:" followed by the rule and the reason. -->

### Do / Don't

**Do:**
- Keep the service narrow: one route per reviewed pfSense operation.
- Keep the operations console limited to controller state: tokens, redacted activity,
  the tested SSH connection, notifications, portable export and import, debug logging,
  and the administrator's own sign-in security.

**Don't:**
- Turn the console into a firewall configuration surface.
- Add pfSense management features beyond the reviewed action set.

## Architecture and Data

### Architecture

`src/index.ts` starts `src/server.ts`, which opens controller state and registers
middleware and the route modules. Route modules depend on `lib/`; `lib/` never depends
on routes. The console in `src/web/` talks to the service only over the HTTP API and is
served from `/admin`.

#### API Contract Rules

- One route maps to one allowlisted operation; never accept a command string from a
  request.
- Authenticate and rate-limit requests before opening an SSH connection.
- Validate every parameter against a closed schema with realistic size and range bounds.
- Prefer POST for operations that cause side effects. Any compatibility route using GET
  must be documented, tested, and scheduled for removal.
- Serve the API under `/api/v1`. The root paths `/`, `/system`, `/ping`, and `/wol` are
  documented, tested compatibility aliases until a deliberate major release removes them.
- Return every error as `{ error: { code, message, issues? } }` with a stable code.
- Give each action a bounded execution time and a stable mapping from internal failures
  to HTTP status codes.
- Preserve data-minimizing responses unless a specific response field is reviewed for
  sensitivity and added to the contract.
- Keep health and readiness routes free of privileged firewall data.
- Version breaking route or schema changes deliberately; do not silently reinterpret
  existing input.

#### pfSense Adapter Rules

- Keep SSH connection management and pfSense command definitions behind one narrow
  adapter.
- Commands must be constants or assembled from validated typed values with safe
  argument handling.
- Never interpolate an untrusted address, MAC, interface, path, or option directly into
  a shell command.
- Always disconnect in a `finally` path after a successful connection attempt.
- Distinguish authentication, connection, timeout, command, and validation failures in
  internal errors while keeping public responses minimal.
- Make retry behavior explicit. Do not automatically repeat an operation that may have
  succeeded unless it is proven idempotent.

#### Notification Adapter Rules

- Keep every third-party notification API behind its project-owned service adapter in
  `apps/api/src/lib/notifiers/`; `notifications.ts` owns payload building and the public
  notification functions, not service requests.

### Data Flow and Ownership

- Automation clients call the action routes with a Bearer token; the service checks the
  token and scope, validates the request, runs the fixed command over SSH, and returns
  a data-minimizing result.
- The console signs in with a session cookie and changes controller state through the
  `/api/v1` console routes.
- `lib/state.ts` owns all persistent state in one SQLite database under
  `DATA_DIRECTORY/database/`, with the generated encryption key at
  `DATA_DIRECTORY/keys/installation.key`. In the container this is the `/config` volume.
- Alerts leave through the notifier adapters; the export file leaves through the backup
  routes.

### Error Strategy

| Layer            | Strategy                                                                             |
|------------------|--------------------------------------------------------------------------------------|
| Environment      | Fail startup with path-specific validation errors before listening                   |
| Authentication   | Return an authentication failure without revealing which credential check failed     |
| Request schema   | Reject invalid input before SSH work with a stable client-error response             |
| pfSense adapter  | Wrap failures into typed internal categories and always clean up sessions            |
| Route handler    | Map typed failures to the public status contract and log a redacted cause            |
| Unexpected error | Return a generic server failure and retain diagnostic context only in protected logs |

## Project Guardrails

### Security, Privacy, and Secrets

#### Authentication and Secret Rules

- Client personal access tokens, SSH passwords, private keys, and host trust material
  are secrets.
- Authenticate clients with scoped personal access tokens. Store live controller state
  in embedded SQLite without requiring an external database service.
- Store only SHA-256 token hashes on the server. Raw tokens belong exclusively to their
  clients and must have at least 256 bits of random entropy.
- Keep scopes closed and route-specific: `pfsense:read`, `reachability:read`, and
  `wol:execute`. Client tokens never grant browser administration.
- Return `401` for missing, malformed, unknown, or expired tokens and `403` when a valid
  token lacks the required scope.
- Never print a supplied or generated personal access token to application logs. The
  console may show a new raw value once, at creation.
- Do not place secrets in command-line arguments, image layers, committed files, error
  responses, snapshots, or test fixtures.
- Compare credentials with a timing-safe mechanism appropriate to their representation.
- Apply console token changes immediately through the shared state boundary. Revoking a
  record must invalidate public requests without a restart.
- Require HTTPS for every request that crosses a trusted host boundary because Bearer
  credentials are reusable until expiry or revocation.
- Prefer SSH key authentication. Password and private-key updates from the console must
  pass a live SSH test before replacing working settings, remain write-only over HTTP,
  and persist only as authenticated ciphertext in the protected controller data volume.
- Notification destination secrets, such as tokens, passwords, and webhook URLs, are
  encrypted with the database encryption key, like the SSH credentials, and never
  returned after saving. If the key is lost, they are removed and the affected
  destinations stay paused until the secrets are entered again.
- Redact authorization headers, credentials, private keys, commands containing sensitive
  values, and raw SSH errors from logs.
- Never require secrets to start the container or bake them into an image. The
  administrator account comes from the setup code, the encryption key is generated into
  the data volume, and client tokens are created in the console.

#### Operations Console Rules

- Authenticate the console with a local username and Argon2id password hash; never
  accept a client token or pfSense username and password as the console login.
- Create the administrator account only through the first-run setup screen, using the
  one-time code printed in the container log while no account exists.
- Exchange local credentials for an HttpOnly, SameSite-strict browser session that lasts
  24 hours. Store only a hash of each session in SQLite so restarts don't sign the
  administrator out, and resolve the account from the database on every request.
- Ask for an authenticator or recovery code only after the password passes, as a
  separate step.
- Require CSRF protection, sent in the `X-CSRF-Token` header, and separate login
  throttling of 10 failed attempts per client address every 15 minutes for every
  state-changing browser request.
- Trust `X-Forwarded-*` headers only from private and loopback addresses, derive the
  public origin from each request, and bind each passkey to the hostname it was added
  on. There is no public URL or trusted-proxy setting.
- Never return token hashes, stored SSH passwords, or private-key contents through the
  administrative API. New raw personal tokens may be returned once at creation.
- Require the current administrator password for username or password changes,
  authenticator setup and removal, new recovery codes, and adding or removing passkeys.
  A password change invalidates every other browser session.
- Manage notification destinations, backups, and diagnostics only from a signed-in
  console session. Requests that carry a client token get `403` and can never read or
  change them.
- Require a fresh, one-use identity confirmation (password, authenticator code, or
  passkey) before a backup export or import, counted against the sign-in throttle.
- Treat activity as a curated audit surface, not unrestricted container-log access. Store
  bounded action names, outcomes, actor identifiers, timestamps, and summaries only.
- Keep `/admin` behind HTTPS and preferably add reverse-proxy network or identity controls
  for internet-accessible deployments.

### Platform and Domain Rules

#### Current Action Boundaries

- **Connectivity:** establish an authenticated session and report only controller-level
  success or failure.
- **System information:** run `uname -mrs` and return only the validated operating system,
  release, and architecture fields.
- **Ping:** accept a validated IP address and bounded count; reject options or hostnames
  that could alter command parsing unless deliberately supported.
- **Wake-on-LAN:** validate canonical MAC and broadcast-address input before execution.

Adding another action requires its user problem, pfSense command, privilege level,
inputs, idempotency, timeout, response semantics, and tests to be documented first.

#### Docker and Operations

- The `Dockerfile`, `compose.yml`, and `packages/docker/rootfs/` are generated from
  `packages/docker/manifest.json`; the image compiles the API inside the multi-stage
  build and never consumes a host build directory.
- The container starts s6 as root, validates `PUID`, `PGID`, and `TZ`, and drops the
  API longrun to the configured numeric identity.
- Keep mutable controller state, including the SQLite database and
  `keys/installation.key`, in the `/config` volume with restrictive permissions.
- Keep `/config` for app-owned data only: Nova's startup script recursively changes its
  ownership to `PUID`/`PGID`. Other declared writable paths change ownership only at their
  top folder, never recursively.
- Provide liveness for the Express process and readiness that reflects completed startup
  validation without repeatedly connecting to pfSense.
- Handle SIGTERM and SIGINT by stopping new requests, allowing bounded active work to
  finish, closing SSH sessions, and exiting within the grace period.
- Set explicit HTTP, SSH connection, and command timeouts.
- Send alerts in the background with a 10-second limit per send and no retries. Run the
  5-minute scheduled SSH check only while a destination that isn't paused wants the
  pfSense alerts and the pfSense password or key is saved.
- Emit structured, redacted logs with request correlation and action names.
- Put internet-accessible deployments behind an HTTPS reverse proxy or private overlay,
  and never publish the service's plain-HTTP listener directly.

### Compatibility

- Supported Node.js versions come from `engines` in each `package.json`.
- The root action paths stay as compatibility aliases of their `/api/v1` routes (see
  API Contract Rules).
- When state exists only in the deprecated `/data` location, the Nova-generated init
  moves it into a mounted `/config` volume; without a `/config` mount it keeps using
  `/data` and warns.
- The deprecated `PFSENSE_*` variables still seed a new connection.

## Testing and Verification

### Test Strategy

- Unit-test request schemas, authentication, failure mapping, and command construction.
- Use an SSH adapter fake for ordinary route tests; automated tests must not require a
  live production firewall.
- Add integration coverage for middleware order, rate limits, timeouts, connection
  cleanup, and graceful shutdown.
- Test command-injection payloads and malformed address or MAC inputs explicitly.
- Verify every container build starts with documented configuration, reports health, and
  terminates cleanly.
- Use a disposable lab firewall only for opt-in end-to-end verification.

### Required Verification

Build the container image as well as the service, and use only an approved disposable
lab for opt-in pfSense end-to-end verification.

## Documentation and Ownership

### Documentation Structure

- `apps/docs/` owns the user-facing documentation site, published to GitHub Pages.
- `VISION.md` owns the user problem, scope, positioning, and open product decisions.
- `PROJECT_RULES.md` owns API boundaries, security rules, and repository mechanics.

### Ownership and Maintenance

- Nova generates `Dockerfile`, `compose.yml`, and `packages/docker/rootfs/` (from
  `packages/docker/manifest.json`), the `README.md` files, the `.env.sample` files,
  `.gitignore`, `.dockerignore`, `.github/` workflows and issue templates, `CHANGELOG.md`,
  `AGENTS.md`, `CLAUDE.md`, and `conventions/`.
- Edit `apps/api/`, `apps/docs/`, `packages/docker/manifest.json`, `nova.config.json`,
  `VISION.md`, and `PROJECT_RULES.md` directly.
- When an action, route, or console page changes, update the matching pages in
  `apps/docs/docs/`.

## Publishing and Deployment

### Release Process

Do not broaden the supported action set without documenting and verifying the new
contract first.

### CI/CD Workflows

| Workflow file                                                         | Trigger                               | What it does                                                                                                      |
|-----------------------------------------------------------------------|---------------------------------------|-------------------------------------------------------------------------------------------------------------------|
| `.github/workflows/nova-publish-project.yml`                          | Release published, or manual          | Builds the docs and container image, then publishes the docs to GitHub Pages and the image to Docker Hub and GHCR |
| `.github/workflows/nova-check-sponsor-gated-issues-sponsor-check.yml` | Issue opened or closed, issue comment | Checks issues against sponsor gating                                                                              |
| `.github/workflows/nova-lock-inactive-issues-lock-inactive.yml`       | Weekly schedule, or manual            | Locks inactive issues                                                                                             |

### Environments

| Environment  | URL / Identifier                                | Purpose                   |
|--------------|-------------------------------------------------|---------------------------|
| GitHub Pages | https://mrjackyliang.github.io/pfsense-actions/ | Documentation site        |
| Docker Hub   | `mrjackyliang/pfsense-actions`                  | Published container image |
| GHCR         | `ghcr.io/mrjackyliang/pfsense-actions`          | Published container image |

## Additional Project Rules

### Shared Console Foundation

The console's shell, navigation, primitives, dialogs, sign-in and security views (including
passkeys and TOTP), API tokens, notifications, formatting, toasts, theme, and shared stylesheets
are copies shared by cbnventures/outpost, mrjackyliang/pfsense-actions,
mrjackyliang/transmission-vpn, and mrjackyliang/discord-stonker-bot. Change shared behavior in
all four repositories together.
