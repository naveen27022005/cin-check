export type EntityType = 'Company' | 'LLP' | 'Unknown';

export type ListingStatus = 'Listed' | 'Unlisted' | 'N/A';

export type ResultStatus = 'valid' | 'invalid';

export type SegmentKey =
  | 'listing'
  | 'nic'
  | 'state'
  | 'year'
  | 'ownership'
  | 'roc'
  | 'llpPrefix'
  | 'llpNumber'
  | 'raw';

export interface IdentifierSegment {
  key: SegmentKey;
  label: string;
  value: string;
  description: string;
  isError?: boolean;
  isWarning?: boolean;
  tone: 'blue' | 'teal' | 'indigo' | 'purple' | 'rose' | 'neutral' | 'error' | 'warning';
}

export interface DiagnosticIssue {
  field: SegmentKey | 'length' | 'format';
  positionLabel: string;
  message: string;
  suggestion?: string;
}

export interface DecodedResult {
  id: string;
  lineNumber: number;
  rawInput: string;
  normalized: string;
  charCount: number;
  status: ResultStatus;
  isValid: boolean;
  hasWarning: boolean;
  entityType: EntityType;
  listingStatus: ListingStatus;
  stateCode: string | null;
  stateName: string | null;
  canonicalStateCode: string | null;
  isLegacyStateCode: boolean;
  yearOfIncorporation: number | null;
  companyTypeCode: string | null;
  companyType: string;
  nicCode: string | null;
  nicDescription: string | null;
  rocSerial: string | null;
  segments: IdentifierSegment[];
  errors: DiagnosticIssue[];
  warnings: DiagnosticIssue[];
  errorSummary: string;
  warningSummary: string;
}

export interface BulkSummary {
  totalNonEmpty: number;
  totalChecked: number;
  validCompanies: number;
  validLlps: number;
  warningsCount: number;
  invalidCount: number;
}

export interface BulkDecodeOutput {
  results: DecodedResult[];
  summary: BulkSummary;
  processingMs: number;
}

export interface StateAliasInfo {
  canonicalCode: string;
  stateName: string;
  note: string;
}

export type FilterTab = 'all' | 'valid' | 'warnings' | 'invalid';

export type SortField =
  | 'lineNumber'
  | 'normalized'
  | 'status'
  | 'entityType'
  | 'listingStatus'
  | 'stateName'
  | 'yearOfIncorporation'
  | 'companyType';

export type SortDirection = 'asc' | 'desc';
