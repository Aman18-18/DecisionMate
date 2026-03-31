/**
 * Computes a score for each option.
 * Score = (pros.length - cons.length) * weight
 * Returns an array sorted by score descending.
 */
export function computeScores(options) {
  return options
    .map((opt) => ({
      id: opt.id,
      name: opt.name || 'Unnamed Option',
      score: (opt.pros.filter((p) => p.trim()).length - opt.cons.filter((c) => c.trim()).length) * opt.weight,
      prosCount: opt.pros.filter((p) => p.trim()).length,
      consCount: opt.cons.filter((c) => c.trim()).length,
      weight: opt.weight,
    }))
    .sort((a, b) => b.score - a.score);
}

export function computeOptionScore(option) {
  const pros = option.pros.filter((p) => p.trim()).length;
  const cons = option.cons.filter((c) => c.trim()).length;
  return (pros - cons) * option.weight;
}
