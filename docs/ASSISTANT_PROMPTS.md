# Prompt Guardrails

Asisten memakai `systemInstruction` dengan batasan berikut:

1. **Grounding** — hanya menjawab dari katalog dokumen yang disuntikkan.
2. **No fabrication** — dilarang mengarang nomor, tanggal, atau tautan Drive.
3. **Escalation** — bila tidak ditemukan, sarankan menghubungi SEMA
   (`semamikompwt@gmail.com`).
4. **Language** — bahasa Indonesia formal dan sopan.
5. **Temperature rendah (0.2)** — menjawab konsisten dan faktual.

## Contoh interaksi

- "Apa itu UUD LK 2026?" -> ringkas fungsi + nomor + tautan dokumen.
- "Daftar SK terbaru" -> sebutkan SK dari katalog, bukan karangan.
- "Siapa presiden Indonesia?" -> tolak menjawab, arahkan ke topik JDIH.
