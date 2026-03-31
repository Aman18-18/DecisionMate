import { computeOptionScore } from '../utils/scoreEngine';

const WEIGHT_LABELS = { 1: 'Low', 2: 'Below Avg', 3: 'Average', 4: 'High', 5: 'Critical' };

function ListEditor({ label, items, color, onAdd, onRemove, onChange, placeholder }) {
  return (
    <div className="flex-1">
      <div className={`text-xs font-semibold uppercase tracking-widest mb-2 ${color}`}>{label}</div>
      <div className="flex flex-col gap-1.5">
        {items.map((item, idx) => (
          <div key={idx} className="flex gap-1.5 items-center group">
            <input
              type="text"
              value={item}
              onChange={(e) => onChange(idx, e.target.value)}
              placeholder={placeholder}
              className="focus-ring flex-1 bg-[var(--clr-bg)] border border-[var(--clr-border)] rounded-lg px-2.5 py-1.5 text-sm text-[var(--clr-text)] placeholder-[var(--clr-text-muted)] transition-colors focus:border-[var(--clr-accent)]"
            />
            <button
              onClick={() => onRemove(idx)}
              title="Remove"
              className="opacity-0 group-hover:opacity-100 transition-opacity text-[var(--clr-danger)] hover:scale-110 active:scale-95 text-lg leading-none"
            >
              ×
            </button>
          </div>
        ))}
        <button
          onClick={onAdd}
          className={`mt-0.5 text-xs font-medium ${color} opacity-70 hover:opacity-100 transition-opacity text-left`}
        >
          + Add {label.toLowerCase().slice(0, -1)}
        </button>
      </div>
    </div>
  );
}

export default function OptionCard({ option, index, onUpdate, onRemove }) {
  const score = computeOptionScore(option);

  function updateField(field, value) {
    onUpdate({ ...option, [field]: value });
  }

  function addPro() { onUpdate({ ...option, pros: [...option.pros, ''] }); }
  function removePro(i) {
    const pros = option.pros.filter((_, idx) => idx !== i);
    onUpdate({ ...option, pros: pros.length ? pros : [''] });
  }
  function changePro(i, val) {
    const pros = [...option.pros]; pros[i] = val;
    onUpdate({ ...option, pros });
  }

  function addCon() { onUpdate({ ...option, cons: [...option.cons, ''] }); }
  function removeCon(i) {
    const cons = option.cons.filter((_, idx) => idx !== i);
    onUpdate({ ...option, cons: cons.length ? cons : [''] });
  }
  function changeCon(i, val) {
    const cons = [...option.cons]; cons[i] = val;
    onUpdate({ ...option, cons });
  }

  const scoreColor =
    score > 0 ? 'text-[var(--clr-success)]' :
    score < 0 ? 'text-[var(--clr-danger)]' :
    'text-[var(--clr-text-muted)]';

  return (
    <div className="animate-fadeInUp rounded-2xl border border-[var(--clr-border)] bg-[var(--clr-surface)] p-4 flex flex-col gap-4 shadow-lg hover:border-[var(--clr-accent)] transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center gap-3">
        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--clr-surface2)] flex items-center justify-center text-xs font-bold text-[var(--clr-accent)]">
          {index + 1}
        </span>
        <input
          type="text"
          value={option.name}
          onChange={(e) => updateField('name', e.target.value)}
          placeholder="Option name…"
          className="focus-ring flex-1 bg-transparent border-b border-[var(--clr-border)] pb-0.5 text-[var(--clr-heading)] font-semibold text-base placeholder-[var(--clr-text-muted)] focus:border-[var(--clr-accent)] transition-colors outline-none"
        />
        <div className={`text-sm font-bold tabular-nums ${scoreColor}`} title="Live score">
          {score > 0 ? '+' : ''}{score}
        </div>
        <button
          onClick={onRemove}
          title="Remove option"
          className="text-[var(--clr-text-muted)] hover:text-[var(--clr-danger)] transition-colors text-xl leading-none"
        >
          ×
        </button>
      </div>

      {/* Pros / Cons */}
      <div className="flex gap-4">
        <ListEditor
          label="Pros"
          items={option.pros}
          color="text-[var(--clr-success)]"
          onAdd={addPro}
          onRemove={removePro}
          onChange={changePro}
          placeholder="Add a pro…"
        />
        <ListEditor
          label="Cons"
          items={option.cons}
          color="text-[var(--clr-danger)]"
          onAdd={addCon}
          onRemove={removeCon}
          onChange={changeCon}
          placeholder="Add a con…"
        />
      </div>

      {/* Weight slider */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--clr-text-muted)]">Importance weight</span>
          <span className="text-xs font-bold text-[var(--clr-accent)]">{option.weight} / 5 — {WEIGHT_LABELS[option.weight]}</span>
        </div>
        <input
          type="range"
          min={1}
          max={5}
          step={1}
          value={option.weight}
          onChange={(e) => updateField('weight', Number(e.target.value))}
          className="w-full accent-[var(--clr-accent)]"
        />
        <div className="flex justify-between text-[10px] text-[var(--clr-text-muted)] mt-0.5">
          {[1,2,3,4,5].map(n => <span key={n}>{n}</span>)}
        </div>
      </div>
    </div>
  );
}
