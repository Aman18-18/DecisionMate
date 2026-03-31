import OptionCard from './OptionCard';

function ValidationMessage({ msg }) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/30 px-3 py-2 text-sm text-red-400">
      <span>⚠</span> {msg}
    </div>
  );
}

export default function DecisionForm({ problem, options, error, onProblemChange, onOptionUpdate, onOptionRemove, onAddOption, onAnalyze }) {
  return (
    <div className="flex flex-col gap-6">
      {/* Problem input */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-widest text-[var(--clr-text-muted)] mb-2">
          Decision Problem
        </label>
        <input
          id="decision-problem"
          type="text"
          value={problem}
          onChange={(e) => onProblemChange(e.target.value)}
          placeholder="e.g. Which job offer should I accept?"
          className="focus-ring w-full bg-[var(--clr-surface)] border border-[var(--clr-border)] rounded-xl px-4 py-3 text-[var(--clr-heading)] text-base placeholder-[var(--clr-text-muted)] focus:border-[var(--clr-accent)] transition-colors outline-none"
        />
      </div>

      {/* Options */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-semibold uppercase tracking-widest text-[var(--clr-text-muted)]">
            Options <span className="text-[var(--clr-accent)]">({options.length})</span>
          </label>
          <button
            id="add-option-btn"
            onClick={onAddOption}
            disabled={options.length >= 6}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-[var(--clr-accent)]/10 text-[var(--clr-accent)] hover:bg-[var(--clr-accent)]/20 
              disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            <span className="text-base leading-none">+</span> Add Option
            {options.length >= 6 && <span className="text-[10px] opacity-60">(max 6)</span>}
          </button>
        </div>

        {options.length === 0 && (
          <div className="rounded-xl border border-dashed border-[var(--clr-border)] p-8 text-center text-[var(--clr-text-muted)] text-sm">
            No options yet. Click <strong className="text-[var(--clr-accent)]">+ Add Option</strong> to get started.
          </div>
        )}

        <div className="flex flex-col gap-3">
          {options.map((opt, idx) => (
            <OptionCard
              key={opt.id}
              option={opt}
              index={idx}
              onUpdate={(updated) => onOptionUpdate(opt.id, updated)}
              onRemove={() => onOptionRemove(opt.id)}
            />
          ))}
        </div>
      </div>

      {/* Validation */}
      {error && <ValidationMessage msg={error} />}

      {/* Analyze */}
      <button
        id="analyze-btn"
        onClick={onAnalyze}
        disabled={options.length === 0}
        className="relative w-full py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-[var(--clr-accent)] to-[var(--clr-accent2)]
          text-white shadow-lg shadow-[var(--clr-accent)]/25 hover:brightness-110 active:scale-[0.98] transition-all
          disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
      >
        Analyze Decision ✦
      </button>
    </div>
  );
}
