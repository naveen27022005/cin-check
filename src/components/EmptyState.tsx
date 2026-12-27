import { FileSearch, FilterX, Sparkles } from 'lucide-react';

interface EmptyStateProps {
  mode: 'empty-input' | 'no-matches';
  onLoadSample?: () => void;
  onResetFilters?: () => void;
}

export function EmptyState({ mode, onLoadSample, onResetFilters }: EmptyStateProps) {
  if (mode === 'no-matches') {
    return (
      <div className="rounded-xl border border-line bg-surface px-6 py-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface-subtle text-ink-subtle ring-1 ring-line">
          <FilterX className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-ink">
          No entries match the current filter
        </h3>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-ink-muted">
          Try clearing your search query or switching back to the All tab to view every decoded identifier.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-line-strong bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-dashed border-line-strong bg-surface px-6 py-12 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-tint text-primary">
        <FileSearch className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-ink">
        No identifiers to check yet
      </h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-ink-muted">
        Paste one or more 21-character CINs or 7-character LLPINs in the box above (one per line), or load a realistic sample list to see instant decoding in action.
      </p>
      {onLoadSample && (
        <button
          type="button"
          onClick={onLoadSample}
          className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-primary-tint px-4 py-2 text-sm font-semibold text-primary-on-tint transition-colors duration-150 hover:bg-purple-200/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Try Sample List
        </button>
      )}
    </div>
  );
}
