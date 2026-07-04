# Frontend Guidelines

## Current Stack
- Framework: Next.js in `/apps/web`.
- Language: TypeScript.
- Styling: Tailwind CSS.
- Shared contracts: `packages/shared`.

## Backend Communication
- Local web URL: `http://localhost:3000`.
- Local API URL: `http://localhost:3001/api`.
- Web code must call API endpoints and must not import Prisma or NestJS internals.

## Auth Storage
Authentication implementation is planned Phase 1 work. Do not document browser token storage behavior as implemented until the auth flow exists.

## Future Mobile
Mobile is Phase 8 future work. Do not add Expo, React Native, or mobile storage guidance as current implementation.
