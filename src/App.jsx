import { useState, useCallback } from 'react';
import DecisionForm from './components/DecisionForm';
import ResultsPanel from './components/ResultsPanel';
import { computeScores } from './utils/scoreEngine';

function createOption(id) {
  return { id, name: '', pros: [''], cons: [''], weight: 3 };
}

let nextId = 1;

export default function App() {
  const [problem, setProblem] = useState('');
  const [options, setOptions] = useState([createOption(nextId++)]);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const handleOptionUpdate = useCallback((id, updated) => {
    setOptions((prev) => prev.map((o) => (o.id === id ? updated : o)));
    setResults(null); // clear stale results on edit
  }, []);

  const handleOptionRemove = useCallback((id) => {
    setOptions((prev) => prev.filter((o) => o.id !== id));
    setResults(null);
  }, []);

  const handleAddOption = useCallback(() => {
    setOptions((prev) => [...prev, createOption(nextId++)]);
    setResults(null);
    setError('');
  }, []);

  const handleAnalyze = useCallback(() => {
    setError('');

    if (!problem.trim()) {
      setError('Please describe your decision problem before analyzing.');
      return;
    }
    if (options.length === 0) {
      setError('Add at least one option to analyze.');
      return;
    }
    const unnamed = options.filter((o) => !o.name.trim());
    if (unnamed.length > 0) {
      setError(`Please name all options before analyzing (${unnamed.length} unnamed).`);
      return;
    }

    const scored = computeScores(options);
    setResults(scored);
  }, [problem, options]);

  const handleReset = () => {
    setProblem('');
    setOptions([createOption(nextId++)]);
    setResults(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-[var(--clr-bg)] flex flex-col">
      {/* Nav */}
      <header className="border-b border-[var(--clr-border)] bg-[var(--clr-surface)]/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">⚖️</span>
            <span className="text-lg font-extrabold tracking-tight text-[var(--clr-heading)]">
              Decision<span className="text-[var(--clr-accent)]">Mate</span>
            </span>
          </div>
          <button
            onClick={handleReset}
            className="text-xs font-semibold text-[var(--clr-text-muted)] hover:text-[var(--clr-heading)] transition-colors px-3 py-1.5 rounded-lg hover:bg-[var(--clr-surface2)]"
          >
            ↺ Reset
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--clr-heading)] mb-2">
          Make smarter decisions,{' '}
          <span className="bg-gradient-to-r from-[var(--clr-accent)] to-[var(--clr-accent2)] bg-clip-text text-transparent">
            together
          </span>
          .
        </h1>
        <p className="text-[var(--clr-text-muted)] max-w-xl mx-auto text-base">
          Add your options, weigh the pros and cons, and let DecisionMate surface the best choice with a clear, data-driven score.
        </p>
      </section>

      {/* Main two-column layout */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 pb-12 pt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Left: Input panel */}
        <section className="rounded-2xl border border-[var(--clr-border)] bg-[var(--clr-surface)] p-5 shadow-xl">
          <div className="flex items-center gap-2 mb-5 pb-4 border-b border-[var(--clr-border)]">
            <span className="text-base">📝</span>
            <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--clr-text-muted)]">Input Panel</h2>
          </div>
          <DecisionForm
            problem={problem}
            options={options}
            error={error}
            onProblemChange={(val) => { setProblem(val); setResults(null); setError(''); }}
            onOptionUpdate={handleOptionUpdate}
            onOptionRemove={handleOptionRemove}
            onAddOption={handleAddOption}
            onAnalyze={handleAnalyze}
          />
        </section>

        {/* Right: Results panel */}
        <section className="rounded-2xl border border-[var(--clr-border)] bg-[var(--clr-surface)] p-5 shadow-xl lg:sticky lg:top-20">
          <div className="flex items-center gap-2 mb-5 pb-4 border-b border-[var(--clr-border)]">
            <span className="text-base">📊</span>
            <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--clr-text-muted)]">Results Panel</h2>
          </div>

          {results ? (
            <ResultsPanel results={results} problem={problem} />
          ) : (
            <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
              <span className="text-5xl">🎯</span>
              <p className="text-[var(--clr-text-muted)] text-sm max-w-xs">
                Fill in your options and click <strong className="text-[var(--clr-accent)]">Analyze Decision</strong> to see your results here.
              </p>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--clr-border)] py-4 text-center text-xs text-[var(--clr-text-muted)]">
        DecisionMate · Score = (pros − cons) × weight
      </footer>
    </div>
  );
}
