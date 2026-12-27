import { useState } from 'react';
import type { DecodedResult, IdentifierSegment } from '../types';

interface SegmentBreakdownProps {
  result: DecodedResult;
  compact?: boolean;
}

const TONE_CLASSES: Record<IdentifierSegment['tone'], string> = {
  blue: 'bg-segment-blue text-segment-on-blue border-blue-200/80',
  teal: 'bg-segment-teal text-segment-on-teal border-teal-200/80',
  indigo: 'bg-segment-indigo text-segment-on-indigo border-indigo-200/80',
  purple: 'bg-primary-tint text-primary-on-tint border-purple-200/80',
  rose: 'bg-segment-rose text-segment-on-rose border-rose-200/80',
  neutral: 'bg-gray-100 text-gray-700 border-gray-200',
  error: 'bg-status-error text-status-on-error border-red-300 font-semibold',
  warning: 'bg-status-warning text-status-on-warning border-amber-300 font-semibold ring-1 ring-amber-300/70',
};

const TRUNCATE_LIMIT = 48;

export function SegmentBreakdown({ result, compact = false }: SegmentBreakdownProps) {
  const [expanded, setExpanded] = useState(false);

  // Raw malformed entry (length mismatch, huge strings, etc.)
  if (result.segments.length === 1 && result.segments[0].key === 'raw') {
    const rawValue = result.segments[0].value;
    const isLong = rawValue.length > TRUNCATE_LIMIT;
    const displayText = isLong && !expanded ? `${rawValue.slice(0, TRUNCATE_LIMIT)}…` : rawValue;

    return (
      <div className="space-y-1.5">
        <div
          className="inline-block max-w-full break-all rounded-md border border-red-300 bg-status-error px-2 py-1 font-mono text-xs font-medium text-status-on-error sm:text-[13px]"
          title={result.segments[0].description}
        >
          {displayText}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-subtle">
          <span className="tabular-nums font-medium">{result.charCount} chars</span>
          {isLong && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex min-h-[32px] items-center rounded px-1.5 font-semibold text-primary hover:bg-primary-tint hover:text-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:min-h-[24px]"
            >
              {expanded ? 'Collapse' : 'Show full string'}
            </button>
          )}
        </div>
      </div>
    );
  }

  const isLlpin = result.entityType === 'LLP' && result.isValid;

  return (
    <div className="space-y-1">
      <div className="flex flex-wrap items-center gap-0.5 font-mono text-xs sm:text-[13px]">
        {result.segments.map((seg, idx) => (
          <span key={`${seg.key}-${idx}`} className="inline-flex items-center">
            {isLlpin && idx === 1 && (
              <span className="px-0.5 font-mono text-ink-subtle">-</span>
            )}
            <span
              tabIndex={0}
              title={`${seg.label}: ${seg.description}`}
              aria-label={`${seg.label} ${seg.value}: ${seg.description}`}
              className={`inline-flex cursor-help items-center rounded border transition-transform duration-100 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                compact ? 'px-1 py-0.5' : 'px-1.5 py-0.5'
              } ${TONE_CLASSES[seg.tone]}`}
            >
              {seg.value}
            </span>
          </span>
        ))}
      </div>
      {result.normalized !== result.rawInput.trim() && (
        <p className="text-[11px] text-ink-subtle [overflow-wrap:anywhere]">
          Normalized from{' '}
          <span className="font-mono break-all">{result.rawInput.trim()}</span>
        </p>
      )}
    </div>
  );
}
