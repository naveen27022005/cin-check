import { AlertTriangle, XCircle } from 'lucide-react';
import type { DecodedResult } from '../types';
import { SegmentBreakdown } from './SegmentBreakdown';
import { StatusBadge } from './StatusBadge';

interface ResultsCardsProps {
  results: DecodedResult[];
}

export function ResultsCards({ results }: ResultsCardsProps) {
  return (
    <div className="space-y-3 md:hidden">
      {results.map((row) => {
        const cardBorder = !row.isValid
          ? 'border-red-200 border-l-[3px] border-l-red-500'
          : row.hasWarning
            ? 'border-amber-200 border-l-[3px] border-l-amber-400'
            : 'border-line';

        return (
          <article
            key={row.id}
            className={`rounded-xl border bg-surface p-4 shadow-sm ${cardBorder}`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="tabular-nums text-xs font-semibold text-ink-subtle">
                Line {row.lineNumber}
              </span>
              <StatusBadge result={row} />
            </div>

            <div className="mt-2.5">
              <SegmentBreakdown result={row} compact />
            </div>

            {row.isValid ? (
              <>
                <dl className="mt-3.5 grid grid-cols-2 gap-2.5 rounded-lg border border-line bg-surface-subtle p-3 text-xs">
                  <div>
                    <dt className="font-medium text-ink-subtle">Entity Type</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{row.entityType}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-ink-subtle">Listing</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{row.listingStatus}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-ink-subtle">State / UT</dt>
                    <dd className="mt-0.5 font-semibold text-ink">
                      {row.stateName ?? 'N/A'}
                      {row.isLegacyStateCode && row.canonicalStateCode && (
                        <span className="ml-1 inline-flex rounded bg-status-warning px-1 py-0.5 font-mono text-[10px] font-semibold text-status-on-warning ring-1 ring-amber-300/70">
                          {row.stateCode}→{row.canonicalStateCode}
                        </span>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-ink-subtle">Year</dt>
                    <dd className="mt-0.5 tabular-nums font-semibold text-ink">
                      {row.yearOfIncorporation ?? 'N/A'}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="font-medium text-ink-subtle">Company Type</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{row.companyType}</dd>
                  </div>
                  {row.nicCode && (
                    <div className="col-span-2">
                      <dt className="font-medium text-ink-subtle">NIC Industry</dt>
                      <dd className="mt-0.5 text-ink">
                        <span className="font-mono font-semibold text-segment-on-teal">
                          {row.nicCode}
                        </span>
                        {row.nicDescription ? ` · ${row.nicDescription}` : ''}
                      </dd>
                    </div>
                  )}
                </dl>

                {row.hasWarning &&
                  row.warnings.map((w, idx) => (
                    <div
                      key={idx}
                      className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-status-warning/80 px-3 py-2.5 text-xs leading-relaxed text-status-on-warning"
                    >
                      <AlertTriangle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <p>{w.message}</p>
                    </div>
                  ))}
              </>
            ) : (
              <ul className="mt-3 space-y-2 rounded-lg border border-red-200 bg-red-50/70 p-3">
                {row.errors.map((err, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs leading-relaxed text-status-on-error"
                  >
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                      <span className="mr-1.5 rounded bg-red-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-status-on-error">
                        {err.positionLabel}
                      </span>
                      <span>{err.message}</span>
                      {err.suggestion && (
                        <p className="mt-0.5 text-[11px] text-red-800/80">
                          Fix: {err.suggestion}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </article>
        );
      })}
    </div>
  );
}
