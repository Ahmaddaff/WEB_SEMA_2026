# JDIH SEMA Amikom Purwokerto 2026

**Project oleh Ahmad Dafanda Abdullah** — Web Developer & IoT Engineer, Universitas Amikom Purwokerto.

## Ringkasan Proyek (5W1H)

| Aspek | Keterangan |
|---|---|
| **What (Apa)** | Portal Jaringan Dokumentasi & Informasi Hukum (JDIH) SEMA Universitas Amikom Purwokerto bertema Liquid Glassmorphism, dengan katalog dokumen hukum dan asisten hukum berbasis Gemini. |
| **Why (Kenapa)** | Dokumen hukum kampus (UUD, UU, TAP-MUSWA, SK) sebelumnya tersebar dan sulit dicari; portal ini menyatukannya dengan pencarian real-time serta asisten AI yang menjawab berdasarkan katalog agar mahasiswa lebih mudah memahami regulasi. |
| **Who (Siapa)** | Ahmad Dafanda Abdullah untuk mahasiswa, pengurus Senat Mahasiswa, dan civitas akademika Universitas Amikom Purwokerto. |
| **When (Kapan)** | Dibuat 27 Oktober 2026 untuk masa jabatan SEMA 2026. |
| **Where (Di mana)** | Universitas Amikom Purwokerto; dikonfigurasi untuk deploy Vercel (`vercel.json`), namun saat ini belum ada link production yang aktif. |
| **How (Bagaimana / Mekanisme)** | Aplikasi Vite 8 + React 19 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`) dengan akordion interaktif dan pencarian dokumen real-time. Asisten hukum memakai `@google/genai` lewat `api/gemini.js` yang di-grounding pada katalog `api/catalog.js`, dengan pembatasan laju (`api/rateLimit.js`) dan pengujian (`api/smoke.mjs`); konfigurasi lewat `.env` (`GEMINI_API_KEY`). `vercel.json` mengatur rewrite `/api/(.*)` ke `api/gemini.js` dan SPA fallback ke `index.html`. `metadata.json` merangkum identitas & kapabilitas server-side Gemini. |

**Status hosting:** belum ada link live yang terverifikasi.

---

## Cara Menjalankan

Lihat struktur folder dan berkas konfigurasi di repositori ini. Untuk proyek statis, cukup buka `index.html` di browser atau jalankan `python -m http.server 8000`.
