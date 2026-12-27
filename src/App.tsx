import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroInput } from './components/HeroInput';
import { InteractivePlusGrid } from './components/InteractivePlusGrid';
import { CinAnatomyLegend } from './components/CinAnatomyLegend';
import { SummaryBar } from './components/SummaryBar';
import { ResultsTable } from './components/ResultsTable';
import { ResultsCards } from './components/ResultsCards';
import { EmptyState } from './components/EmptyState';
import { SAMPLE_ENTRIES } from './lib/constants';
import { decodeBulkInput } from './lib/decoder';
import type { DecodedResult, FilterTab, SortDirection, SortField } from './types';

const PAGE_SIZE = 50;

function compareResults(a: DecodedResult, b: DecodedResult, field: SortField): number {
  switch (field) {
    case 'lineNumber':
      return a.lineNumber - b.lineNumber;
    case 'yearOfIncorporation':
      return (a.yearOfIncorporation ?? -1) - (b.yearOfIncorporation ?? -1);
    case 'status': {
      const rank = (r: DecodedResult) => (!r.isValid ? 2 : r.hasWarning ? 1 : 0);
      return rank(a) - rank(b);
    }
    default: {
      const valA = String(a[field] ?? '').toLowerCase();
      const valB = String(b[field] ?? '').toLowerCase();
      return valA.localeCompare(valB);
    }
  }
}

export default function App() {
  const [inputText, setInputText] = useState('');
  const [submittedText, setSubmittedText] = useState('');
  const [hasChecked, setHasChecked] = useState(false);

  const [filterTab, setFilterTab] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('lineNumber');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [page, setPage] = useState(1);

  const resultsRef = useRef<HTMLDivElement>(null);

  const bulkOutput = useMemo(() => {
    if (!hasChecked) return null;
    return decodeBulkInput(submittedText);
  }, [hasChecked, submittedText]);

  const filteredAndSorted = useMemo(() => {
    if (!bulkOutput) return [];
    const q = searchQuery.trim().toLowerCase();

    const filtered = bulkOutput.results.filter((row) => {
      if (filterTab === 'valid' && !row.isValid) return false;
      if (filterTab === 'warnings' && !row.hasWarning) return false;
      if (filterTab === 'invalid' && row.isValid) return false;

      if (!q) return true;
      return (
        row.normalized.toLowerCase().includes(q) ||
        row.rawInput.toLowerCase().includes(q) ||
        row.entityType.toLowerCase().includes(q) ||
        (row.stateName?.toLowerCase().includes(q) ?? false) ||
        (row.stateCode?.toLowerCase().includes(q) ?? false) ||
        row.companyType.toLowerCase().includes(q) ||
        (row.nicCode?.includes(q) ?? false) ||
        row.errorSummary.toLowerCase().includes(q) ||
        row.warningSummary.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      const cmp = compareResults(a, b, sortField);
      return sortDirection === 'asc' ? cmp : -cmp;
    });
  }, [bulkOutput, filterTab, searchQuery, sortField, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageResults = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredAndSorted.slice(start, start + PAGE_SIZE);
  }, [filteredAndSorted, safePage]);

  useEffect(() => {
    setPage(1);
  }, [filterTab, searchQuery, sortField, sortDirection, submittedText]);

  const scrollToResults = () => {
    window.requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleCheck = () => {
    setSubmittedText(inputText);
    setHasChecked(true);
    setFilterTab('all');
    setSearchQuery('');
    setPage(1);
    scrollToResults();
  };

  const handleLoadSample = () => {
    const sample = SAMPLE_ENTRIES.join('\n');
    setInputText(sample);
    setSubmittedText(sample);
    setHasChecked(true);
    setFilterTab('all');
    setSearchQuery('');
    setPage(1);
    scrollToResults();
  };

  const handleClear = () => {
    setInputText('');
    setSubmittedText('');
    setHasChecked(false);
    setFilterTab('all');
    setSearchQuery('');
    setPage(1);
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const hasResults = Boolean(bulkOutput && bulkOutput.summary.totalChecked > 0);

  return (
    <div id="top" className="relative isolate min-h-screen overflow-x-clip text-ink">
      <InteractivePlusGrid />
      <Navbar hasResults={hasResults} />

      <main className="relative z-0">
        <HeroInput
          value={inputText}
          onChange={setInputText}
          onCheck={handleCheck}
          onLoadSample={handleLoadSample}
          onClear={handleClear}
        />

        <div className="space-y-8 py-8 sm:space-y-10 sm:py-10">
          <CinAnatomyLegend />

          <section
            id="results"
            ref={resultsRef}
            aria-label="Decoded results"
            className="mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6"
          >
            {!hasChecked || !bulkOutput || bulkOutput.summary.totalChecked === 0 ? (
              <EmptyState mode="empty-input" onLoadSample={handleLoadSample} />
            ) : (
              <div className="space-y-5">
                <SummaryBar
                  summary={bulkOutput.summary}
                  processingMs={bulkOutput.processingMs}
                  allResults={bulkOutput.results}
                  filterTab={filterTab}
                  onFilterChange={setFilterTab}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />

                {filteredAndSorted.length === 0 ? (
                  <EmptyState
                    mode="no-matches"
                    onResetFilters={() => {
                      setFilterTab('all');
                      setSearchQuery('');
                    }}
                  />
                ) : (
                  <>
                    <ResultsTable
                      results={pageResults}
                      sortField={sortField}
                      sortDirection={sortDirection}
                      onSort={handleSort}
                    />
                    <ResultsCards results={pageResults} />

                    {totalPages > 1 && (
                      <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm sm:flex-row">
                        <span className="tabular-nums text-ink-muted">
                          Showing{' '}
                          <strong className="text-ink">
                            {(safePage - 1) * PAGE_SIZE + 1}–
                            {Math.min(safePage * PAGE_SIZE, filteredAndSorted.length)}
                          </strong>{' '}
                          of <strong className="text-ink">{filteredAndSorted.length}</strong> entries
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={safePage <= 1}
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-line-strong bg-surface px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[40px] sm:px-3"
                          >
                            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                            Prev
                          </button>
                          <span className="tabular-nums px-2 text-xs font-semibold text-ink-muted">
                            Page {safePage} / {totalPages}
                          </span>
                          <button
                            type="button"
                            disabled={safePage >= totalPages}
                            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-line-strong bg-surface px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[40px] sm:px-3"
                          >
                            Next
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="relative z-0 mt-10 border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-xs text-ink-subtle sm:flex-row sm:px-6 sm:text-left">
          <p>
            <strong className="font-semibold text-ink-muted">CINCheck</strong> — Local structure validation &amp; decoding for Indian CINs and LLPINs.
          </p>
          <p>
            Structural check only; confirm active legal status on the official MCA portal.
          </p>
        </div>
      </footer>
    </div>
  );
}
