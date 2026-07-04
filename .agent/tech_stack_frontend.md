# Frontend Tech Stack Specification

## Core Stack
- **Framework:** Expo (React Native) v50+
- **Language:** TypeScript
- **State Management:** React Context API atau Zustand (Lightweight)
- **Data Fetching:** Axios atau TanStack Query (`@tanstack/react-query`) untuk sinkronisasi otomatis dengan REST API NestJS.
- **Styling:** Tailwind CSS via NativeWind atau Tamagui.

## Communication with Backend
- Frontend mendengarkan API Base URL yang mengarah ke `api-trainer.alambiyah.com` (Production) atau `http://localhost:3000` (Development).
- Autentikasi menggunakan JWT. Access token disimpan di memory/state, sedangkan Refresh Token wajib disimpan secara aman menggunakan `expo-secure-store`.