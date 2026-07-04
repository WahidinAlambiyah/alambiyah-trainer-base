# Project Backlog & Agent Tasks (Monorepo)

## Phase 1: Authentication Feature (Vertical Slice)
- [ ] Task 1.1 (Backend): Buat endpoint `/api/auth/register` dan `/api/auth/login` di `/apps/api`.
- [ ] Task 1.2 (Frontend): Buat layar Register dan Login di `/apps/mobile` menggunakan Expo Router.
- [ ] Task 1.3 (Integration): Hubungkan layar login frontend dengan API backend dan simpan JWT menggunakan `expo-secure-store`.

## Phase 2: Workout Logging & Session
- [ ] Task 2.1 (Backend): Selesaikan endpoint `POST /api/workout-sessions/start` dengan dukungan database pooling.
- [ ] Task 2.2 (Frontend): Buat halaman dashboard latihan "Mulai Gym" di aplikasi Mobile yang menembak API tersebut.