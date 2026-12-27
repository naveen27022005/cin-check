import type {
  BulkDecodeOutput,
  DecodedResult,
  DiagnosticIssue,
  IdentifierSegment,
} from '../types';
import {
  CIN_LENGTH,
  CIN_MIN_YEAR,
  COMPANY_TYPES,
  INDIAN_STATES,
  LLPIN_CLEAN_LENGTH,
  LLPIN_REGEX,
  NIC_DIVISIONS,
  STATE_CODE_ALIASES,
} from './constants';

export function getCurrentYear(): number {
  return new Date().getFullYear();
}

/**
 * Formats a valid 7-character LLPIN (with or without hyphen) as `AAA-1234`.
 */
export function normalizeLlpin(value: string): string {
  const clean = value.replace(/-/g, '');
  return `${clean.slice(0, 3)}-${clean.slice(3)}`;
}

function getNicDescription(nicCode: string): string | null {
  if (!/^[0-9]{5}$/.test(nicCode)) return null;
  const division = nicCode.slice(0, 2);
  return NIC_DIVISIONS[division] ?? `NIC Division ${division}`;
}

function makeBaseResult(
  rawInput: string,
  normalized: string,
  lineNumber: number,
  indexKey: string,
): DecodedResult {
  return {
    id: `${lineNumber}-${indexKey}`,
    lineNumber,
    rawInput,
    normalized,
    charCount: normalized.length,
    status: 'invalid',
    isValid: false,
    hasWarning: false,
    entityType: 'Unknown',
    listingStatus: 'N/A',
    stateCode: null,
    stateName: null,
    canonicalStateCode: null,
    isLegacyStateCode: false,
    yearOfIncorporation: null,
    companyTypeCode: null,
    companyType: '—',
    nicCode: null,
    nicDescription: null,
    rocSerial: null,
    segments: [],
    errors: [],
    warnings: [],
    errorSummary: '',
    warningSummary: '',
  };
}

function finalizeResult(result: DecodedResult): DecodedResult {
  result.isValid = result.errors.length === 0;
  result.status = result.isValid ? 'valid' : 'invalid';
  result.hasWarning = result.isValid && result.warnings.length > 0;
  result.errorSummary = result.errors.map((e) => e.message).join(' | ');
  result.warningSummary = result.warnings.map((w) => w.message).join(' | ');
  return result;
}

function decodeLlpin(rawInput: string, normalized: string, lineNumber: number): DecodedResult {
  const formatted = normalizeLlpin(normalized);
  const prefix = formatted.slice(0, 3);
  const digits = formatted.slice(4);

  const result = makeBaseResult(rawInput, formatted, lineNumber, 'llp');
  result.charCount = normalized.length;
  result.entityType = 'LLP';
  result.listingStatus = 'N/A';
  result.stateCode = null;
  result.stateName = 'N/A';
  result.yearOfIncorporation = null;
  result.companyTypeCode = 'LLP';
  result.companyType = 'Limited Liability Partnership';
  result.segments = [
    {
      key: 'llpPrefix',
      label: 'Prefix',
      value: prefix,
      description: '3-letter alphabetic LLPIN series prefix',
      tone: 'purple',
    },
    {
      key: 'llpNumber',
      label: 'Serial',
      value: digits,
      description: '4-digit sequential LLP registration number',
      tone: 'indigo',
    },
  ];

  return finalizeResult(result);
}

function decodeCinCandidate(
  rawInput: string,
  normalized: string,
  lineNumber: number,
  currentYear: number,
): DecodedResult {
  const result = makeBaseResult(rawInput, normalized, lineNumber, 'cin');
  result.entityType = 'Company';

  const listingChar = normalized.slice(0, 1);
  const nicPart = normalized.slice(1, 6);
  const statePart = normalized.slice(6, 8);
  const yearPart = normalized.slice(8, 12);
  const ownershipPart = normalized.slice(12, 15);
  const rocPart = normalized.slice(15, 21);

  const errors: DiagnosticIssue[] = [];
  const warnings: DiagnosticIssue[] = [];
  const segments: IdentifierSegment[] = [];

  // 1. Listing status (pos 1)
  if (listingChar === 'L' || listingChar === 'U') {
    const isListed = listingChar === 'L';
    result.listingStatus = isListed ? 'Listed' : 'Unlisted';
    segments.push({
      key: 'listing',
      label: 'Listing',
      value: listingChar,
      description: isListed ? 'Listed on a recognized stock exchange' : 'Unlisted company',
      tone: 'blue',
    });
  } else {
    errors.push({
      field: 'listing',
      positionLabel: 'Pos 1',
      message: `Invalid 1st character "${listingChar}" — must be "L" (Listed) or "U" (Unlisted).`,
      suggestion: 'Replace the first character with L or U.',
    });
    segments.push({
      key: 'listing',
      label: 'Listing',
      value: listingChar,
      description: 'Must be L (Listed) or U (Unlisted)',
      isError: true,
      tone: 'error',
    });
  }

  // 2. NIC 5-digit industry code (pos 2–6)
  if (/^[0-9]{5}$/.test(nicPart)) {
    const nicDesc = getNicDescription(nicPart);
    result.nicCode = nicPart;
    result.nicDescription = nicDesc;
    segments.push({
      key: 'nic',
      label: 'NIC Code',
      value: nicPart,
      description: nicDesc ? `Industry code ${nicPart} (${nicDesc})` : `5-digit NIC industry code`,
      tone: 'teal',
    });
  } else {
    errors.push({
      field: 'nic',
      positionLabel: 'Pos 2–6',
      message: `Invalid NIC industry code "${nicPart}" — positions 2–6 must contain 5 digits only.`,
      suggestion: 'Replace non-numeric characters in positions 2–6 with digits (0–9).',
    });
    segments.push({
      key: 'nic',
      label: 'NIC Code',
      value: nicPart,
      description: 'Must be 5 numeric digits (0–9)',
      isError: true,
      tone: 'error',
    });
  }

  // 3. State / UT code (pos 7–8)
  const canonicalState = INDIAN_STATES[statePart];
  const aliasInfo = STATE_CODE_ALIASES[statePart];

  if (canonicalState) {
    result.stateCode = statePart;
    result.canonicalStateCode = statePart;
    result.stateName = canonicalState;
    segments.push({
      key: 'state',
      label: 'State / UT',
      value: statePart,
      description: `${statePart} — ${canonicalState}`,
      tone: 'indigo',
    });
  } else if (aliasInfo) {
    result.stateCode = statePart;
    result.canonicalStateCode = aliasInfo.canonicalCode;
    result.stateName = aliasInfo.stateName;
    result.isLegacyStateCode = true;
    warnings.push({
      field: 'state',
      positionLabel: 'Pos 7–8',
      message: aliasInfo.note,
      suggestion: `Canonical MCA code for ${aliasInfo.stateName} is "${aliasInfo.canonicalCode}".`,
    });
    segments.push({
      key: 'state',
      label: 'State / UT',
      value: statePart,
      description: `${statePart} → ${aliasInfo.stateName} (alternate code; MCA standard is ${aliasInfo.canonicalCode})`,
      isWarning: true,
      tone: 'warning',
    });
  } else {
    result.stateCode = statePart;
    errors.push({
      field: 'state',
      positionLabel: 'Pos 7–8',
      message: `"${statePart}" is not a valid Indian State/UT code (positions 7–8).`,
      suggestion: 'Use a valid 2-letter MCA state code (e.g., MH, DL, KA, TN, GJ, TG, WB).',
    });
    segments.push({
      key: 'state',
      label: 'State / UT',
      value: statePart,
      description: `"${statePart}" is not a recognized Indian State/UT code`,
      isError: true,
      tone: 'error',
    });
  }

  // 4. Year of Incorporation (pos 9–12)
  if (!/^[0-9]{4}$/.test(yearPart)) {
    errors.push({
      field: 'year',
      positionLabel: 'Pos 9–12',
      message: `Invalid incorporation year "${yearPart}" — positions 9–12 must be a 4-digit year.`,
      suggestion: `Enter a valid year between ${CIN_MIN_YEAR} and ${currentYear}.`,
    });
    segments.push({
      key: 'year',
      label: 'Year',
      value: yearPart,
      description: `Must be a 4-digit year (${CIN_MIN_YEAR}–${currentYear})`,
      isError: true,
      tone: 'error',
    });
  } else {
    const yearNum = Number(yearPart);
    if (yearNum > currentYear) {
      errors.push({
        field: 'year',
        positionLabel: 'Pos 9–12',
        message: `Future incorporation year "${yearPart}" — must be between ${CIN_MIN_YEAR} and ${currentYear}.`,
        suggestion: `Check for a typo in positions 9–12 (current year is ${currentYear}).`,
      });
      segments.push({
        key: 'year',
        label: 'Year',
        value: yearPart,
        description: `Future year (max allowed: ${currentYear})`,
        isError: true,
        tone: 'error',
      });
    } else if (yearNum < CIN_MIN_YEAR) {
      errors.push({
        field: 'year',
        positionLabel: 'Pos 9–12',
        message: `Year of incorporation "${yearPart}" is too early — must be between ${CIN_MIN_YEAR} and ${currentYear}.`,
        suggestion: `Verify positions 9–12 (Indian corporate records start from ${CIN_MIN_YEAR}).`,
      });
      segments.push({
        key: 'year',
        label: 'Year',
        value: yearPart,
        description: `Too early (minimum allowed: ${CIN_MIN_YEAR})`,
        isError: true,
        tone: 'error',
      });
    } else {
      result.yearOfIncorporation = yearNum;
      segments.push({
        key: 'year',
        label: 'Year',
        value: yearPart,
        description: `Incorporated in ${yearNum}`,
        tone: 'purple',
      });
    }
  }

  // 5. Company Type / Ownership Code (pos 13–15)
  const typeLabel = COMPANY_TYPES[ownershipPart];
  if (typeLabel) {
    result.companyTypeCode = ownershipPart;
    result.companyType = typeLabel;
    segments.push({
      key: 'ownership',
      label: 'Type',
      value: ownershipPart,
      description: `${ownershipPart} — ${typeLabel}`,
      tone: 'rose',
    });
  } else if (!/^[A-Z]{3}$/.test(ownershipPart)) {
    result.companyTypeCode = ownershipPart;
    errors.push({
      field: 'ownership',
      positionLabel: 'Pos 13–15',
      message: `Invalid company type code "${ownershipPart}" — positions 13–15 must be 3 uppercase letters (e.g., PTC, PLC, OPC).`,
      suggestion: 'Use standard MCA codes such as PTC, PLC, OPC, GOI, SGC, NPL, FTC, or ULL.',
    });
    segments.push({
      key: 'ownership',
      label: 'Type',
      value: ownershipPart,
      description: 'Must be 3 letters (e.g., PTC, PLC, OPC)',
      isError: true,
      tone: 'error',
    });
  } else {
    result.companyTypeCode = ownershipPart;
    errors.push({
      field: 'ownership',
      positionLabel: 'Pos 13–15',
      message: `Unknown company type code "${ownershipPart}" at positions 13–15.`,
      suggestion: 'Valid MCA codes include PTC, PLC, OPC, GOI, SGC, NPL, FTC, ULL, ULT, GAP, GAT.',
    });
    segments.push({
      key: 'ownership',
      label: 'Type',
      value: ownershipPart,
      description: `"${ownershipPart}" is not a recognized MCA company type code`,
      isError: true,
      tone: 'error',
    });
  }

  // 6. RoC Serial Number (pos 16–21)
  if (/^[0-9]{6}$/.test(rocPart)) {
    result.rocSerial = rocPart;
    segments.push({
      key: 'roc',
      label: 'RoC Serial',
      value: rocPart,
      description: `6-digit Registrar of Companies serial number`,
      tone: 'neutral',
    });
  } else {
    errors.push({
      field: 'roc',
      positionLabel: 'Pos 16–21',
      message: `Invalid RoC serial number "${rocPart}" — positions 16–21 must contain 6 digits only.`,
      suggestion: 'Replace non-numeric characters in the last 6 digits with 0–9.',
    });
    segments.push({
      key: 'roc',
      label: 'RoC Serial',
      value: rocPart,
      description: 'Must be 6 numeric digits (0–9)',
      isError: true,
      tone: 'error',
    });
  }

  result.errors = errors;
  result.warnings = warnings;
  result.segments = segments;

  if (errors.length > 0) {
    result.entityType = 'Company';
  }

  return finalizeResult(result);
}

function decodeMalformed(
  rawInput: string,
  normalized: string,
  lineNumber: number,
): DecodedResult {
  const result = makeBaseResult(rawInput, normalized, lineNumber, 'err');
  const len = normalized.length;
  const noHyphen = normalized.replace(/-/g, '');
  const looksLikeLlpin =
    len === 7 || (len === 8 && normalized.includes('-')) || (len >= 5 && len <= 9 && normalized.includes('-'));

  if (looksLikeLlpin) {
    result.entityType = 'LLP';
    result.errors.push({
      field: 'format',
      positionLabel: `${len} chars`,
      message: `Invalid LLPIN format "${normalized}" — expected 3 letters followed by 4 digits (e.g., AAA-1234).`,
      suggestion: 'Check that the first 3 characters are A–Z and the last 4 are digits 0–9.',
    });
  } else {
    const extraHint =
      noHyphen.length === LLPIN_CLEAN_LENGTH && !LLPIN_REGEX.test(normalized)
        ? ' It looks close to an LLPIN — expected 3 letters + 4 digits like AAA-1234.'
        : len > 100
          ? ' This line is unusually long; verify each identifier is pasted on its own line.'
          : len >= 18 && len <= 24
            ? ' It is close to a 21-character CIN — check for missing or extra characters.'
            : ' Paste a 21-character CIN (e.g., L17110MH1973PLC019786) or 7-character LLPIN (e.g., AAA-1234).';

    result.errors.push({
      field: 'length',
      positionLabel: `${len} chars`,
      message: `Expected ${CIN_LENGTH} characters for CIN or ${LLPIN_CLEAN_LENGTH} for LLPIN, got ${len}.${extraHint}`,
      suggestion:
        len > CIN_LENGTH
          ? `Remove ${len - CIN_LENGTH} extra character(s) or split concatenated entries onto separate lines.`
          : `Add the missing ${CIN_LENGTH - len} character(s) for a CIN or verify if it is an LLPIN.`,
    });
  }

  result.segments = [
    {
      key: 'raw',
      label: 'Input',
      value: normalized,
      description: `Invalid length or format (${len} characters)`,
      isError: true,
      tone: 'error',
    },
  ];

  return finalizeResult(result);
}

/**
 * Pure, zero-DOM decoder and validator for a single CIN or LLPIN string.
 */
export function decodeIdentifier(
  rawInput: string,
  lineNumber = 1,
  currentYear = getCurrentYear(),
): DecodedResult {
  const trimmed = rawInput.trim();
  const normalized = trimmed.toUpperCase();

  // Check LLPIN first (7 alphanumeric or 8 with hyphen)
  if (LLPIN_REGEX.test(normalized)) {
    return decodeLlpin(rawInput, normalized, lineNumber);
  }

  // Exact 21-character CIN candidate → run pinpoint positional diagnostics
  if (normalized.length === CIN_LENGTH) {
    return decodeCinCandidate(rawInput, normalized, lineNumber, currentYear);
  }

  return decodeMalformed(rawInput, normalized, lineNumber);
}

/**
 * Decodes a multi-line bulk input string and computes summary counts.
 */
export function decodeBulkInput(
  rawText: string,
  options: { currentYear?: number } = {},
): BulkDecodeOutput {
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const { currentYear = getCurrentYear() } = options;

  const lines = rawText.split(/\r?\n/);
  const results: DecodedResult[] = [];

  let totalNonEmpty = 0;
  let validCompanies = 0;
  let validLlps = 0;
  let warningsCount = 0;
  let invalidCount = 0;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();
    if (!trimmed) continue;

    totalNonEmpty++;

    const decoded = decodeIdentifier(rawLine, i + 1, currentYear);
    results.push(decoded);

    if (decoded.isValid) {
      if (decoded.entityType === 'Company') {
        validCompanies++;
      } else if (decoded.entityType === 'LLP') {
        validLlps++;
      }
      if (decoded.hasWarning) {
        warningsCount++;
      }
    } else {
      invalidCount++;
    }
  }

  const end = typeof performance !== 'undefined' ? performance.now() : Date.now();

  return {
    results,
    summary: {
      totalNonEmpty,
      totalChecked: results.length,
      validCompanies,
      validLlps,
      warningsCount,
      invalidCount,
    },
    processingMs: Math.max(0, Number((end - start).toFixed(2))),
  };
}
