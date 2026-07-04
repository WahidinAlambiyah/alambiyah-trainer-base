# AI Prompt Strategy & Guardrails

## Context Limitation Strategy
Untuk menghemat token biaya dan menghindari context window limit, backend tidak boleh mengirimkan mentah-mentah seluruh riwayat latihan user. 
setiap kali sebuah `workout_session` selesai (`status: completed`), jalankan background job/trigger bagi AI untuk membaca sesi tersebut dan menuliskan 1-2 kalimat ringkasan (AI Memory Summary) ke tabel `ai_memories` atau `user_profiles`.

## Payload Structure ke LLM
Saat user melakukan chat, backend hanya merakit payload minimalis berikut:
{
  "profile": { "age": 32, "goal": "muscle_gain", "level": "beginner" },
  "ai_memory_summary": "User berlatih dada di sesi terakhir. Mengeluhkan nyeri ringan pada siku kanan saat melakukan Chest Press set ke-3 dengan beban 20kg.",
  "current_workout_session_active": { "day_name": "Day A", "exercises_left": ["Lat Pulldown", "Seated Row"] },
  "currentMessage": "Hari ini siku saya sudah mendingan, apa beban chest press tetap sama?"
}

## AI Agent Guardrails (Wajib Dipatuhi)
1. **Safety First:** Jika mendeteksi kata kunci keluhan fisik fatal seperti 'nyeri hebat', 'pusing', 'kesemutan', atau 'dada sakit', AI harus memberikan respons penanganan pertama: hentikan gerakan, turunkan intensitas, atau istirahat. Jangan pernah memberikan diagnosis medis buatan.
2. **Progressive Overload Rule:** Berikan rekomendasi kenaikan beban jika user sukses melahap target set/reps (misal 3 set x 12 reps) di 2 sesi berurutan. Berikan saran penurunan beban jika terjadi deload drastis.