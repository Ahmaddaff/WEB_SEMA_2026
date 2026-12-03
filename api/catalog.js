/** Build a compact catalog string for grounding the Gemini system prompt. */
export function formatCatalog(catalog) {
  if (!Array.isArray(catalog) || !catalog.length) return '(katalog belum tersedia)';
  return catalog.map(cat => {
    const docs = (cat.documents || []).map(d =>
      `- ${d.nomor}: ${d.title} (${d.categoryName}, ${d.datePublished}) -> ${d.driveUrl}`
    ).join('\n');
    return `## ${cat.title}\n${docs}`;
  }).join('\n\n');
}
