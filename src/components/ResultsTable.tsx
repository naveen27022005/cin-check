import { AlertTriangle, ArrowDown, ArrowUp, ArrowUpDown, XCircle } from 'lucide-react';
import type { DecodedResult, SortDirection, SortField } from '../types';
import { SegmentBreakdown } from './SegmentBreakdown';
import { StatusBadge } from './StatusBadge';

interface ResultsTableProps {
  results: DecodedResult[];
  sortField: SortField;
  sortDirection: SortDirection;
  onSort: (field: SortField) => void;
}

interface SortHeaderProps {
  field: SortField;
  label: string;
  activeField: SortField;
  direction: SortDirection;
  onSort: (field: SortField) => void;
  className?: string;
}

function SortHeader({
  field,
  label,
  activeField,
  direction,
  onSort,
  className = '',
}: SortHeaderProps) {
  const isActive = activeField === field;
  return (
    <th
      scope="col"
      className={`whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-ink-subtle ${className}`}
    >
      <button
        type="button"
        onClick={() => onSort(field)}
        className="inline-flex items-center gap-1 transition-colors hover:text-ink focus:outline-none focus-visible:text-primary"
      >
        {label}
        {isActive ? (
          direction === 'asc' ? (
            <ArrowUp className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          ) : (
            <ArrowDown className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          )
        ) : (
          <ArrowUpDown className="h-3.5 w-3.5 opacity-45" aria-hidden="true" />
        )}
      </button>
    </th>
  );
}

export function ResultsTable({
  results,
  sortField,
  sortDirection,
  onSort,
}: ResultsTableProps) {
  return (
    <div className="hidden overflow-hidden rounded-xl border border-line bg-surface shadow-sm md:block">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-line">
          <thead className="bg-surface-subtle">
            <tr>
              <SortHeader
                field="lineNumber"
                label="#"
                activeField={sortField}
                direction={sortDirection}
                onSort={onSort}
                className="w-12"
              />
              <SortHeader
                field="normalized"
                label="Identifier (Segment View)"
                activeField={sortField}
                direction={sortDirection}
                onSort={onSort}
              />
              <SortHeader
                field="status"
                label="Status"
                activeField={sortField}
                direction={sortDirection}
                onSort={onSort}
              />
              <SortHeader
                field="entityType"
                label="Entity"
                activeField={sortField}
                direction={sortDirection}
                onSort={onSort}
              />
              <SortHeader
                field="listingStatus"
                label="Listed"
                activeField={sortField}
                direction={sortDirection}
                onSort={onSort}
              />
              <SortHeader
                field="stateName"
                label="State / UT"
                activeField={sortField}
                direction={sortDirection}
                onSort={onSort}
              />
              <SortHeader
                field="yearOfIncorporation"
                label="Year"
                activeField={sortField}
                direction={sortDirection}
                onSort={onSort}
              />
              <SortHeader
                field="companyType"
                label="Company Type / Notes"
                activeField={sortField}
                direction={sortDirection}
                onSort={onSort}
              />
            </tr>
          </thead>

          <tbody className="divide-y divide-line bg-surface">
            {results.map((row) => {
              const rowAccent = !row.isValid
                ? 'bg-red-50/35 hover:bg-red-50/60'
                : row.hasWarning
                  ? 'bg-amber-50/40 hover:bg-amber-50/70'
                  : 'hover:bg-surface-subtle/80';

              const borderAccent = !row.isValid
                ? 'border-l-[3px] border-l-red-500'
                : row.hasWarning
                  ? 'border-l-[3px] border-l-amber-400'
                  : 'border-l-[3px] border-l-transparent';

              return (
                <tr key={row.id} className={`align-top transition-colors ${rowAccent}`}>
                  <td
                    className={`whitespace-nowrap px-4 py-3.5 tabular-nums text-xs font-medium text-ink-subtle ${borderAccent}`}
                  >
                    {row.lineNumber}
                  </td>

                  <td className="max-w-[300px] px-4 py-3.5">
                    <SegmentBreakdown result={row} />
                    {row.isValid && row.nicCode && (
                      <p className="mt-1.5 text-[11px] text-ink-subtle">
                        <span className="font-mono font-medium text-segment-on-teal">
                          NIC {row.nicCode}
                        </span>
                        {row.nicDescription ? ` · ${row.nicDescription}` : ''}
                      </p>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3.5">
                    <StatusBadge result={row} />
                  </td>

                  <td className="whitespace-nowrap px-4 py-3.5 text-sm font-medium text-ink">
                    {row.entityType}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3.5 text-sm text-ink-muted">
                    {row.listingStatus}
                  </td>

                  <td className="px-4 py-3.5 text-sm text-ink">
                    {row.stateName ? (
                      <div className="space-y-0.5">
                        <span className="font-medium">{row.stateName}</span>
                        {row.isLegacyStateCode && row.canonicalStateCode && (
                          <div className="inline-flex items-center gap-1 rounded bg-status-warning px-1.5 py-0.5 font-mono text-[11px] font-semibold text-status-on-warning ring-1 ring-amber-300/70">
                            {row.stateCode} → {row.canonicalStateCode}
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-ink-subtle">—</span>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3.5 tabular-nums text-sm text-ink">
                    {row.yearOfIncorporation ?? <span className="text-ink-subtle">N/A</span>}
                  </td>

                  <td className="min-w-[230px] max-w-[340px] px-4 py-3.5 text-sm">
                    {row.isValid ? (
                      <div className="space-y-2">
                        <p className="font-medium text-ink">{row.companyType}</p>
                        {row.hasWarning &&
                          row.warnings.map((w, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2 rounded-lg border border-amber-200 bg-status-warning/70 px-2.5 py-2 text-xs leading-relaxed text-status-on-warning"
                            >
                              <AlertTriangle
                                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <div>
                                <p className="font-medium">{w.message}</p>
                              </div>
                            </div>
                          ))}
                      </div>
                    ) : (
                      <ul className="space-y-1.5">
                        {row.errors.map((err, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-1.5 text-xs leading-relaxed text-status-on-error"
                          >
                            <XCircle
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600"
                              aria-hidden="true"
                            />
                            <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                              <span className="mr-1 rounded bg-red-100 px-1 py-0.5 font-mono text-[10px] font-semibold text-status-on-error">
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
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
