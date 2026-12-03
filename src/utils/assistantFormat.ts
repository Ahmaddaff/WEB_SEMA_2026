/** Normalize whitespace and strip accidental markdown fences from answers. */
export function formatAnswer(text: string): string {
  return text
    .replace(/^```[a-z]*\n?/gi, '')
    .replace(/```$/, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
