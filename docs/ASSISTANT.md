# Asisten Hukum SEMA (Gemini)

Fitur tanya-jawab dokumen hukum berbasis Gemini, di-grounding pada katalog
JDIH SEMA Amikom Purwokerto.

## Arsitektur

- `api/gemini.js` — Vercel Serverless Function, memanggil `@google/genai`
  dengan `systemInstruction` berisi daftar dokumen hukum.
- `src/utils/geminiAssistant.ts` — klien fetch bertipe.
- `src/components/AssistantPanel.tsx` — panel chat dengan prompt saran.
- `src/App.tsx` — tombol mengambang + state panel.

## Konfigurasi

Set `GEMINI_API_KEY` di Secrets / environment. Opsional: `GEMINI_MODEL`
(default `gemini-2.5-flash`). Tanpa kunci, endpoint mengembalikan `503`
dan UI menampilkan pesan yang ramah.

## Batasan

Asisten hanya menjawab berdasarkan katalog dokumen yang disuntikkan ke
prompt; tidak mengarang nomor/tautan dan bukan pengganti penasihat hukum.
