# Tech Stack Specification - Alambiyah AI Personal Trainer

## Core Stack
- **Backend Framework:** Node.js v20+ dengan NestJS (Modular Architecture)
- **Language:** TypeScript
- **Database:** Supabase PostgreSQL
- **ORM:** Prisma Client
- **Caching & Rate Limiting:** Redis via Upstash (`@nestjs/throttler` + `throttler-storage-redis`)
- **AI Provider:** Abstraksi Provider (Gemini API & OpenAI API) via Official SDK

## Deployment & Production Architecture
- **API Hosting:** Vercel Serverless Functions
- **Database Pooling:** Wajib menggunakan Supabase Connection Pooler (mode Session/Transaction via port 6543) atau Prisma Accelerate untuk mencegah error 'Max Connection Exceeded' akibat sifat stateless serverless.
- **Runtime Limit Mitigation:** Karena Vercel Hobby Plan membatasi timeout 10 detik, modul AI Chat yang membutuhkan waktu streaming/generative lama disarankan menggunakan Edge Runtime (jika didukung) atau disiapkan untuk migrasi ke Render/Fly.io.

## Security & Validation
- **Authentication:** Custom JWT (Access Token berumur pendek + Hashed Refresh Token di DB).
- **Password Hashing:** Bcrypt.
- **Input Validation:** `class-validator` dan `class-transformer` di tingkat Global Pipes NestJS.
- **Idempotency:** Gunakan Redis untuk menyimpan Idempotency Key pada endpoint mutasi kritis seperti `POST /api/workout-sessions/start`.