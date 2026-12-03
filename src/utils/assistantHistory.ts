const KEY = 'sema-assistant-history';

export function loadHistory(): string[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; }
  catch (e) { return []; }
}

export function saveQuestion(q: string): string[] {
  const next = [q, ...loadHistory().filter(x => x !== q)].slice(0, 5);
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
  return next;
}
