# Database Design (Prisma / PostgreSQL) - Alambiyah AI

## Schema Rules
- Gunakan tipe data `DateTime` dengan timezone (`timestamptz` di PostgreSQL) untuk `started_at` dan `completed_at` guna menghindari isu selisih waktu server dan user.
- Semua primary key menggunakan `String` berbasis `UUID`.

## Table Relations & Definitions

### 1. User & Profiles
- `users`: Menyimpan data autentikasi dasar (`id`, `email`, `password_hash`).
- `user_profiles`: Informasi fisik user, tujuan fitness, catatan cedera, dan kolom `ai_memory_summary` (berisi ringkasan kondisi latihan terakhir dari AI untuk menghemat token window).

### 2. Workout Plan (Master & Program)
- `exercises`: Master data gerakan gym (Nama, target otot, instruksi, alternatif alat).
- `workout_plans`: Program latihan aktif (misal: "Beginner Full Body - 4 Weeks").
- `workout_plan_days`: Hari latihan dalam program (Day A, Day B).
- `workout_plan_exercises`: Relasi jembatan penentu target set, repetisi, dan beban awal dalam rencana program.

### 3. Workout Tracking (Ternormalisasi)
- `workout_sessions`: Sesi latihan aktual ketika user mengklik "Start Workout" di gym.
- `session_exercises`: Mencatat latihan apa saja yang *benar-benar dilakukan* pada sesi tersebut.
- `exercise_sets`: Detail performa per set (Set ke-N, berat beban, jumlah repetisi, nilai RPE, dan catatan rasa sakit/nyeri).

### 4. AI & Chat Communications
- `chat_messages`: Log obrolan user dengan AI pendamping.
- `ai_memories`: Penyimpanan jangka panjang untuk ringkasan evolusi latihan user dari minggu ke minggu.