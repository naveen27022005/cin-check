import { useMemo } from 'react';
import { CheckCheck, Sparkles, Trash2 } from 'lucide-react';

interface HeroInputProps {
  value: string;
  onChange: (value: string) => void;
  onCheck: () => void;
  onLoadSample: () => void;
  onClear: () => void;
}

export function HeroInput({
  value,
  onChange,
  onCheck,
  onLoadSample,
  onClear,
}: HeroInputProps) {
  const nonEmptyLines = useMemo(() => {
    if (!value.trim()) return 0;
    return value.split(/\r?\n/).filter((line) => line.trim().length > 0).length;
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      onCheck();
    }
  };

  return (
    <section
      id="checker"
      className="relative border-b border-line/80 pb-10 pt-10 sm:pb-14 sm:pt-14"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200/80 bg-surface/90 px-3 py-1 text-xs font-semibold text-primary-on-tint shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Built for Indian CAs, Lawyers &amp; Compliance Teams
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl sm:leading-[1.12] sm:tracking-[-1.2px]">
            Bulk CIN &amp; LLPIN Checker
          </h1>

          <p className="mx-auto mt-3.5 max-w-2xl text-[15px] leading-relaxed text-ink-muted sm:text-[17px]">
            Paste a list of CINs and LLPINs to validate format, decode state, year, listing status &amp; company type, and pinpoint errors instantly — zero latency, right in your browser.
          </p>
        </div>

        {/* Elevated Input Card */}
        <div className="mt-8 rounded-2xl border border-line bg-surface p-4 shadow-elevated sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="bulk-identifier-input"
              className="text-sm font-semibold text-ink"
            >
              Paste CINs or LLPINs (one per line)
            </label>

            <span className="tabular-nums text-xs font-medium text-ink-subtle">
              {nonEmptyLines} {nonEmptyLines === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          <textarea
            id="bulk-identifier-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={7}
            spellCheck={false}
            autoCapitalize="characters"
            autoComplete="off"
            placeholder={
              'L17110MH1973PLC019786\nU72200DL2019PTC345678\nAAA-1234\nU72900TS2022PTC165432'
            }
            className="mt-3 w-full resize-y rounded-xl border border-line bg-surface-subtle p-3.5 font-mono text-base leading-relaxed text-ink placeholder:text-gray-400 transition-colors duration-150 focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 sm:text-[14px]"
          />

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onLoadSample}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-purple-200 bg-primary-tint px-3.5 py-2 text-sm font-semibold text-primary-on-tint transition-colors duration-150 hover:bg-purple-200/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:flex-none"
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                Try Sample List
              </button>

              <button
                type="button"
                onClick={onClear}
                disabled={!value}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink-muted transition-colors duration-150 hover:bg-surface-subtle hover:text-ink disabled:cursor-not-allowed disabled:opacity-45 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Clear
              </button>
            </div>

            <button
              type="button"
              onClick={onCheck}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto"
            >
              <CheckCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              Check List
            </button>
          </div>

          <p className="mt-3 text-center text-xs text-ink-subtle sm:text-left">
            Spaces are trimmed automatically, blank lines are ignored, and lowercase entries are normalized. Your data never leaves this browser tab.
          </p>
        </div>
      </div>
    </section>
  );
}
