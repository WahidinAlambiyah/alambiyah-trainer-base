# Alambiyah Trainer

AI-powered personal trainer platform — chat with an AI trainer, create workouts, log exercises, track progress, and receive personalized recommendations.

## Monorepo Structure

```
alambiyah-trainer/
├── apps/
│   ├── api/          # NestJS backend (port 3001)
│   └── web/          # Next.js frontend (port 3000)
├── packages/
│   └── shared/       # Shared types & constants
├── docs/             # Documentation
│   ├── README.md
│   ├── SDD.md
│   ├── API_ROUTES.md
│   └── DEVELOPMENT.md
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.base.json
```

## Quick Start

```bash
pnpm install
pnpm dev
```

Then open:

- **Web app**: http://localhost:3000
- **API health**: http://localhost:3001/health
- **Swagger docs**: http://localhost:3001/api/docs

## Tech Stack

| Layer       | Technology              |
|-------------|-------------------------|
| Backend     | NestJS, Prisma, JWT     |
| Database    | Supabase PostgreSQL     |
| Cache       | Upstash Redis           |
| AI          | Provider-ready (OpenAI) |
| Frontend    | Next.js, Tailwind CSS   |
| Monorepo    | pnpm workspaces         |

## Documentation

- [Architecture & Design](./docs/SDD.md)
- [API Routes](./docs/API_ROUTES.md)
- [Development Setup](./docs/DEVELOPMENT.md)

## License

MIT
