import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Loader2 } from 'lucide-react';
import { askAssistant } from '../utils/geminiAssistant';
import { SUGGESTED_PROMPTS } from '../data/assistantPrompts';
import { loadHistory, saveQuestion } from '../utils/assistantHistory';
import type { AssistantMessage } from '../utils/geminiAssistant';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AssistantPanel({ open, onClose }: Props) {
  const [messages, setMessages] = useState<AssistantMessage[]>([
    { role: 'assistant', text: 'Halo! Tanyakan apa saja tentang dokumen hukum SEMA Amikom Purwokerto.' },
  ]);
  const [input, setInput] = useState('');
  const [recent, setRecent] = useState<string[]>(() => loadHistory());
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  async function send(question: string) {
    const q = question.trim().slice(0, 1000);
    if (!q || loading) return;
    setMessages(prev => [...prev, { role: 'user', text: q }]);
    setInput('');
    setRecent(saveQuestion(q));
    setLoading(true);
    try {
      const answer = await askAssistant(q);
      setMessages(prev => [...prev, { role: 'assistant', text: answer }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: err instanceof Error ? err.message : 'Maaf, terjadi kesalahan.',
      }]);
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-3 sm:items-center"
         role="dialog" aria-modal="true" aria-label="Asisten Hukum SEMA">
      <div className="glass-surface flex max-h-[85vh] w-full max-w-md flex-col rounded-2xl border border-white/20 p-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 font-bold text-white text-sm">
            <Sparkles className="w-4 h-4 text-purple-300" /> Asisten Hukum SEMA
          </div>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setMessages([{ role: 'assistant', text: 'Percakapan direset. Ada yang bisa saya bantu?' }])}
                    aria-label="Reset percakapan" className="text-[11px] text-slate-400 hover:text-white mr-1">Reset</button>
            <button type="button" onClick={onClose} aria-label="Tutup asisten"
                    className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-3 space-y-2.5 text-xs">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-xl px-3 py-2 leading-relaxed ${
                m.role === 'user' ? 'bg-purple-600/40 text-white' : 'bg-white/10 text-slate-200'}`}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && <div role="status" aria-live="polite" className="flex items-center gap-1.5 text-slate-400">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Menjawab…
          </div>}
          <div ref={endRef} />
        </div>

        {messages.length <= 1 && recent.length > 0 && (
          <div className="pb-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">Terakhir ditanyakan</p>
            <div className="flex flex-wrap gap-1.5">
              {recent.map(q => (
                <button key={q} type="button" onClick={() => send(q)}
                        className="rounded-lg bg-white/5 border border-white/10 px-2 py-1 text-[11px] text-slate-300 hover:bg-white/10 text-left">
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.length <= 1 && (
          <div className="flex flex-wrap gap-1.5 pb-2">
            {SUGGESTED_PROMPTS.map(p => (
              <button key={p.label} type="button" onClick={() => send(p.question)}
                      className="rounded-lg bg-white/5 border border-white/10 px-2 py-1 text-[11px] text-purple-200 hover:bg-white/10">
                {p.label}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-center gap-2 pt-2 border-t border-white/10">
          <input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)}
                 placeholder="Tanyakan dokumen hukum…"
                 aria-label="Pertanyaan untuk asisten"
                 className="flex-1 bg-black/30 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-400 border border-white/10 focus:outline-none focus:border-purple-400/60" />
          <button type="submit" disabled={loading || !input.trim()}
                  aria-label="Kirim pertanyaan"
                  className="p-2 rounded-xl bg-purple-600/60 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-purple-600">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
