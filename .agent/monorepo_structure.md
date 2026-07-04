# Monorepo Workspace Rules

## Directory Map
- `/apps/api`: Aplikasi Backend utama menggunakan NestJS.
- `/apps/mobile`: Aplikasi Mobile frontend menggunakan Expo React Native.
- `/packages/shared-types`: (Jika ada) Tempat berbagi skema Zod atau tipe data TypeScript antara API dan Mobile.

## Agent Execution Guardrails
- Saat memproses Task Backend, pastikan Anda hanya bekerja di dalam direktori `/apps/api`. Jangan membuat komponen UI di sini.
- Saat memproses Task Frontend, pastikan Anda bekerja di direktori `/apps/mobile`. Jangan mengimpor modul NestJS atau Prisma secara langsung ke frontend; semua komunikasi wajib melalui HTTP REST API call ke `/apps/api`.