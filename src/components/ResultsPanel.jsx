import ComparisonChart from './ComparisonChart';

function ScoreBadge({ score }) {
  if (score > 0) return <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400">+{score}</span>;
  if (score < 0) return <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-red-500/20 text-red-400">{score}</span>;
  return <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-slate-500/20 text-slate-400">0</span>;
}

export default function ResultsPanel({ results, problem }) {
  if (!results || results.length === 0) return null;

  const best = results[0];
  const isTie = results.length > 1 && results[0].score === results[1].score;

  return (
    <div className="animate-fadeInUp flex flex-col gap-6">
      {/* Header */}
      <div>
        <h2 className="text-lg font-bold text-[var(--clr-heading)] mb-0.5">Analysis Results</h2>
        {problem && (
          <p className="text-sm text-[var(--clr-text-muted)]">For: <span className="text-[var(--clr-accent)]">{problem}</span></p>
        )}
      </div>

      {/* Best option spotlight */}
      <div className="animate-pulse-glow rounded-2xl border border-[var(--clr-accent)]/40 bg-[var(--clr-surface)] p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">🏆</span>
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--clr-accent)]">
            {isTie ? 'Tied for Best' : 'Recommended'}
          </span>
        </div>
        <p className="text-2xl font-bold text-[var(--clr-heading)] mb-1">{best.name}</p>
        <p className="text-sm text-[var(--clr-text-muted)]">
          Score: <span className="font-mono font-bold text-[var(--clr-success)]">{best.score > 0 ? '+' : ''}{best.score}</span>
          &nbsp;· {best.prosCount} pros, {best.consCount} cons, weight {best.weight}
        </p>
        {isTie && (
          <p className="mt-2 text-xs text-[var(--clr-warning)] font-medium">
            ⚠ Multiple options have the same score — it's a tie!
          </p>
        )}
      </div>

      {/* Ranked list */}
      <div className="flex flex-col gap-2">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--clr-text-muted)]">All Options Ranked</h3>
        {results.map((r, i) => (
          <div
            key={r.id}
            className={`flex items-center gap-3 rounded-xl px-3 py-2 border transition-colors ${
              i === 0 && !isTie
                ? 'border-[var(--clr-accent)]/30 bg-[var(--clr-surface2)]'
                : 'border-[var(--clr-border)] bg-[var(--clr-surface)]'
            }`}
          >
            <span className="w-6 h-6 rounded-full bg-[var(--clr-surface2)] flex items-center justify-center text-xs font-bold text-[var(--clr-text-muted)]">
              {i + 1}
            </span>
            <span className="flex-1 text-sm font-medium text-[var(--clr-heading)] truncate">{r.name}</span>
            <span className="text-xs text-[var(--clr-text-muted)]">{r.prosCount}↑ {r.consCount}↓ ×{r.weight}</span>
            <ScoreBadge score={r.score} />
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="rounded-2xl border border-[var(--clr-border)] bg-[var(--clr-surface)] p-4">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--clr-text-muted)] mb-4">Score Comparison</h3>
        <ComparisonChart results={results} />
      </div>

      {/* Legend */}
      <div className="flex gap-4 text-xs text-[var(--clr-text-muted)]">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span> Positive score</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block"></span> Negative score</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-500 inline-block"></span> Neutral</span>
      </div>
    </div>
  );
}
