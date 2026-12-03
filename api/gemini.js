import { GoogleGenAI } from '@google/genai';
import { formatCatalog } from './catalog.js';
import { allowRequest } from './rateLimit.js';

function safeParseCatalog(raw) {
  try { return raw ? JSON.parse(raw) : []; } catch (e) { return []; }
}

const SYSTEM_INSTRUCTION = `Kamu adalah asisten JDIH Senat Mahasiswa Universitas Amikom Purwokerto.
Jawab pertanyaan seputar dokumen hukum kampus (UUD, UU turunan, regulasi turunan, TAP-MUSWA, SK) dengan ringkas, akurat, dan berbahasa Indonesia yang sopan.
Hanya gunakan informasi dari daftar dokumen yang diberikan di bawah ini. Jika jawaban tidak ditemukan, katakan terus terang dan sarankan menghubungi SEMA (semamikompwt@gmail.com).
Jangan mengarang nomor dokumen atau tautan. Sertakan nomor dokumen relevan bila ada.

DAFTAR DOKUMEN:
${formatCatalog(safeParseCatalog(process.env.DOCUMENT_CATALOG))}
`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return res.status(503).json({ error: 'Kunci Gemini belum dikonfigurasi.' });
  }
  const ip = (req.headers['x-forwarded-for'] || 'local').toString().split(',')[0];
  if (!allowRequest(ip)) return res.status(429).json({ error: 'Terlalu banyak permintaan. Coba lagi sebentar.' });
  const question = (req.body && req.body.question || '').toString().trim();
  if (!question) return res.status(400).json({ error: 'Pertanyaan tidak boleh kosong.' });
  if (question.length > 1000) return res.status(400).json({ error: 'Pertanyaan terlalu panjang.' });

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
      contents: question,
      config: { systemInstruction: SYSTEM_INSTRUCTION, temperature: 0.2, maxOutputTokens: 512, abortSignal: AbortSignal.timeout(15000) },
    });
    const answer = response.text || 'Maaf, belum ada jawaban yang bisa saya berikan.';
    return res.status(200).json({ answer });
  } catch (err) {
    console.error('Gemini error:', err);
    return res.status(502).json({ error: 'Layanan AI sementara tidak tersedia.' });
  }
}
