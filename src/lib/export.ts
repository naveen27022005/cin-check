import type { DecodedResult } from '../types';

/**
 * Escapes a value for RFC-4180 CSV and guards against spreadsheet formula injection.
 */
function escapeCsvCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '';
  let str = String(value);
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    str = `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildCsvContent(results: DecodedResult[]): string {
  const headers = [
    'Line',
    'Raw Input',
    'Normalized Identifier',
    'Status',
    'Has Alternate Code Flag',
    'Entity Type',
    'Listing Status',
    'State Code',
    'Canonical State Code',
    'State / UT',
    'Year of Incorporation',
    'Company Type Code',
    'Company Type',
    'NIC Code',
    'NIC Division',
    'RoC Serial',
    'Warning Notes',
    'Error Diagnostics',
  ];

  const rows = results.map((r) => [
    r.lineNumber,
    r.rawInput.trim(),
    r.normalized,
    r.isValid ? 'Valid' : 'Invalid',
    r.hasWarning ? 'Yes' : 'No',
    r.entityType,
    r.listingStatus,
    r.stateCode ?? '',
    r.canonicalStateCode ?? '',
    r.stateName ?? '',
    r.yearOfIncorporation ?? '',
    r.companyTypeCode ?? '',
    r.companyType,
    r.nicCode ?? '',
    r.nicDescription ?? '',
    r.rocSerial ?? '',
    r.warningSummary,
    r.errorSummary,
  ]);

  return [headers.map(escapeCsvCell).join(','), ...rows.map((row) => row.map(escapeCsvCell).join(','))].join('\r\n');
}

export function downloadCsv(results: DecodedResult[], filename?: string): void {
  const csv = buildCsvContent(results);
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = filename ?? `cincheck-results-${stamp}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatValidResultsForClipboard(results: DecodedResult[]): string {
  const valid = results.filter((r) => r.isValid);
  const header = ['Identifier', 'Entity Type', 'Listing', 'State / UT', 'Year', 'Company Type', 'Note'].join('\t');
  const lines = valid.map((r) =>
    [
      r.normalized,
      r.entityType,
      r.listingStatus,
      r.stateName ?? 'N/A',
      r.yearOfIncorporation ?? 'N/A',
      r.companyType,
      r.hasWarning ? `Flagged code (${r.stateCode}→${r.canonicalStateCode})` : '',
    ].join('\t'),
  );
  return [header, ...lines].join('\n');
}

export function formatResultsAsJson(results: DecodedResult[]): string {
  const payload = results.map((r) => ({
    lineNumber: r.lineNumber,
    rawInput: r.rawInput.trim(),
    normalized: r.normalized,
    status: r.status,
    hasWarning: r.hasWarning,
    entityType: r.entityType,
    listingStatus: r.listingStatus,
    stateCode: r.stateCode,
    canonicalStateCode: r.canonicalStateCode,
    stateName: r.stateName,
    yearOfIncorporation: r.yearOfIncorporation,
    companyTypeCode: r.companyTypeCode,
    companyType: r.companyType,
    nicCode: r.nicCode,
    nicDescription: r.nicDescription,
    rocSerial: r.rocSerial,
    warnings: r.warnings.map((w) => w.message),
    errors: r.errors.map((e) => e.message),
  }));
  return JSON.stringify(payload, null, 2);
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.setAttribute('readonly', '');
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
