import { formatAnswer } from './assistantFormat';

export interface AssistantMessage {
  role: 'user' | 'assistant';
  text: string;
}

export interface AssistantResponse {
  answer?: string;
  error?: string;
}

/** Ask the Gemini legal assistant a question grounded on the JDIH catalog. */
export async function askAssistant(question: string): Promise<string> {
  const res = await fetch('/api/gemini', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question }),
  });
  const data: AssistantResponse = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Layanan asisten tidak tersedia.');
  }
  return formatAnswer(data.answer || 'Maaf, belum ada jawaban.');
}
