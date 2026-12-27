import { useState } from 'react';
import {
  AlertTriangle,
  Braces,
  Check,
  Copy,
  Download,
  Search,
  X,
} from 'lucide-react';
import type { BulkSummary, DecodedResult, FilterTab } from '../types';
import {
  copyTextToClipboard,
  downloadCsv,
  formatResultsAsJson,
  formatValidResultsForClipboard,
} from '../lib/export';

interface SummaryBarProps {
  summary: BulkSummary;
  processingMs: number;
  allResults: DecodedResult[];
  filterTab: FilterTab;
  onFilterChange: (tab: FilterTab) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function SummaryBar({
  summary,
  processingMs,
  allResults,
  filterTab,
  onFilterChange,
  searchQuery,
  onSearchChange,
}: SummaryBarProps) {
  const [copiedMode, setCopiedMode] = useState<'valid' | 'json' | null>(null);

  const validTotal = summary.validCompanies + summary.validLlps;

  const handleCopyValid = async () => {
    const ok = await copyTextToClipboard(formatValidResultsForClipboard(allResults));
    if (ok) {
      setCopiedMode('valid');
      window.setTimeout(() => setCopiedMode(null), 1800);
    }
  };

  const handleCopyJson = async () => {
    const ok = await copyTextToClipboard(formatResultsAsJson(allResults));
    if (ok) {
      setCopiedMode('json');
      window.setTimeout(() => setCopiedMode(null), 1800);
    }
  };

  const tabs: Array<{ key: FilterTab; label: string; count: number; accent?: string }> = [
    { key: 'all', label: 'All', count: summary.totalChecked },
    { key: 'valid', label: 'Valid', count: validTotal },
    {
      key: 'warnings',
      label: 'Flagged',
      count: summary.warningsCount,
      accent: summary.warningsCount > 0 ? 'text-status-on-warning' : undefined,
    },
    { key: 'invalid', label: 'Invalid', count: summary.invalidCount },
  ];

  return (
    <div className="space-y-4">
      {/* Compact Summary Pills */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs sm:gap-2 sm:px-3.5 sm:text-sm">
          <span className="text-ink-muted">Total Checked</span>
          <span className="tabular-nums font-bold text-ink">{summary.totalChecked}</span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-status-active px-3 py-1.5 text-xs text-status-on-active sm:gap-2 sm:px-3.5 sm:text-sm">
          <span>Valid Companies</span>
          <span className="tabular-nums font-bold">{summary.validCompanies}</span>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-status-llp px-3 py-1.5 text-xs text-status-on-llp sm:gap-2 sm:px-3.5 sm:text-sm">
          <span>Valid LLPs</span>
          <span className="tabular-nums font-bold">{summary.validLlps}</span>
        </div>

        {summary.warningsCount > 0 && (
          <button
            type="button"
            onClick={() => onFilterChange('warnings')}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-amber-300 bg-status-warning px-3 py-1.5 text-xs text-status-on-warning transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:px-3.5 sm:text-sm"
          >
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Alt Code Flagged</span>
            <span className="tabular-nums font-bold">{summary.warningsCount}</span>
          </button>
        )}

        <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-status-error px-3 py-1.5 text-xs text-status-on-error sm:gap-2 sm:px-3.5 sm:text-sm">
          <span>Invalid</span>
          <span className="tabular-nums font-bold">{summary.invalidCount}</span>
        </div>

        <span className="w-full text-xs tabular-nums text-ink-subtle sm:ml-auto sm:w-auto">
          Decoded in {processingMs} ms
        </span>
      </div>

      {/* Controls Bar: Filter Tabs + Search + Export/Copy Actions */}
      <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter results by status"
          className="grid grid-cols-2 gap-1 rounded-lg bg-surface-subtle p-1 sm:flex sm:flex-wrap sm:items-center"
        >
          {tabs.map((tab) => {
            const active = filterTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onFilterChange(tab.key)}
                className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:min-h-[38px] ${
                  active
                    ? 'bg-surface text-ink shadow-sm ring-1 ring-line'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <span className={!active && tab.accent ? tab.accent : ''}>{tab.label}</span>
                <span
                  className={`tabular-nums rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                    active ? 'bg-primary-tint text-primary-on-tint' : 'bg-gray-200/70 text-ink-muted'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search + Actions */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-56 sm:flex-none">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search CIN, state, error…"
              aria-label="Search decoded results"
              className="min-h-[44px] w-full rounded-lg border border-line bg-surface-subtle pl-9 pr-9 text-base text-ink placeholder:text-gray-400 focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20 sm:min-h-[40px] sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-ink-subtle hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={handleCopyValid}
              disabled={validTotal === 0}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45 sm:min-h-[40px]"
            >
              {copiedMode === 'valid' ? (
                <>
                  <Check className="h-4 w-4 shrink-0 text-status-on-active" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                  <span>Copy Valid</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyJson}
              disabled={allResults.length === 0}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45 sm:min-h-[40px]"
            >
              {copiedMode === 'json' ? (
                <>
                  <Check className="h-4 w-4 shrink-0 text-status-on-active" aria-hidden="true" />
                  <span>JSON Copied</span>
                </>
              ) : (
                <>
                  <Braces className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                  <span>JSON</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => downloadCsv(allResults)}
              disabled={allResults.length === 0}
              className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45 sm:col-span-1 sm:min-h-[40px]"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
