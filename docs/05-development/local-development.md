# Local Development

## Prerequisites
- Node.js compatible with the repository engine requirement.
- pnpm.
- Local environment variables configured from safe placeholders.

## Install Dependencies
```bash
pnpm install
```

See [Package Manager Policy](package-manager.md) for pnpm and lockfile rules.

## Run API
```bash
pnpm dev:api
```

Local API URL:

```text
http://localhost:3001/api
```

Swagger URL:

```text
http://localhost:3001/api/docs
```

## Run Web
```bash
pnpm dev:web
```

Local web URL:

```text
http://localhost:3000
```

## Run Both
```bash
pnpm dev
```

## Environment Variables
Use `.env.example` as the reference for local placeholders. Do not commit real secrets.

Important categories:
- Database URL.
- JWT secrets.
- Redis REST credentials.
- AI provider configuration.
- CORS and app URLs.

## Documentation-Only Work
Do not run commands that rewrite source files during documentation-only tasks.

## Related Development Docs
- [Testing](testing.md)
- [CI/CD](ci-cd.md)
- [Package Manager Policy](package-manager.md)
