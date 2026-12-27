import { AlertTriangle, Building2, CheckCircle2, XCircle } from 'lucide-react';
import type { DecodedResult } from '../types';

interface StatusBadgeProps {
  result: DecodedResult;
}

export function StatusBadge({ result }: StatusBadgeProps) {
  if (!result.isValid) {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-status-error px-2.5 py-1 text-xs font-semibold text-status-on-error">
        <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Invalid
      </span>
    );
  }

  if (result.entityType === 'LLP') {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-status-llp px-2.5 py-1 text-xs font-semibold text-status-on-llp">
        <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Valid LLP
      </span>
    );
  }

  if (result.hasWarning) {
    return (
      <span
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-status-warning px-2.5 py-1 text-xs font-semibold text-status-on-warning ring-1 ring-inset ring-amber-300"
        title={result.warningSummary}
      >
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Valid · Flagged
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-status-active px-2.5 py-1 text-xs font-semibold text-status-on-active">
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      Valid Company
    </span>
  );
}
