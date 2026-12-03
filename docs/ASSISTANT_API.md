# Assistant Endpoint

## POST /api/gemini

```json
{ "question": "Apa itu UUD LK 2026?" }
```

Respons sukses `200`:
```json
{ "answer": "UUD LK 2026 adalah ..." }
```

| Status | Makna |
| --- | --- |
| 200 | Jawaban tersedia |
| 400 | Pertanyaan kosong / > 1000 karakter |
| 405 | Method selain POST |
| 429 | Melebihi batas 20 permintaan/menit per IP |
| 502 | Gagal memanggil Gemini |
| 503 | `GEMINI_API_KEY` belum dikonfigurasi |
