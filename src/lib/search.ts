import { ALL_TOOLS } from "./tool-registry";

export type SearchResult = (typeof ALL_TOOLS)[number] & { score: number };

export function searchTools(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);

  const results: SearchResult[] = [];
  for (const tool of ALL_TOOLS) {
    const haystacks = [
      tool.name.toLowerCase(),
      tool.shortDescription.toLowerCase(),
      tool.sectionName.toLowerCase(),
      ...(tool.keywords ?? []).map((k) => k.toLowerCase()),
    ];
    let score = 0;
    let matchedAll = true;
    for (const term of terms) {
      let termScore = 0;
      if (tool.name.toLowerCase() === term) termScore = 100;
      else if (tool.name.toLowerCase().startsWith(term)) termScore = 60;
      else if (haystacks.some((h) => h.includes(term))) termScore = 20;
      if (termScore === 0) matchedAll = false;
      score += termScore;
    }
    if (matchedAll) results.push({ ...tool, score });
  }
  return results.sort((a, b) => b.score - a.score);
}
