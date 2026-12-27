import { describe, expect, it } from 'vitest';
import { decodeBulkInput, decodeIdentifier } from './decoder';
import { COMPANY_TYPES, INDIAN_STATES, SAMPLE_ENTRIES } from './constants';

const FIXED_YEAR = 2026;

describe('decodeIdentifier — Valid CINs', () => {
  it('decodes a valid Listed Public Limited CIN (Reliance-style)', () => {
    const res = decodeIdentifier('L17110MH1973PLC019786', 1, FIXED_YEAR);
    expect(res.isValid).toBe(true);
    expect(res.status).toBe('valid');
    expect(res.hasWarning).toBe(false);
    expect(res.entityType).toBe('Company');
    expect(res.listingStatus).toBe('Listed');
    expect(res.stateCode).toBe('MH');
    expect(res.stateName).toBe('Maharashtra');
    expect(res.yearOfIncorporation).toBe(1973);
    expect(res.companyTypeCode).toBe('PLC');
    expect(res.companyType).toBe('Public Limited Company');
    expect(res.nicCode).toBe('17110');
    expect(res.rocSerial).toBe('019786');
    expect(res.segments).toHaveLength(6);
    expect(res.errors).toHaveLength(0);
    expect(res.warnings).toHaveLength(0);
  });

  it('trims whitespace and normalizes lowercase CIN input', () => {
    const res = decodeIdentifier('  u72200dl2019ptc345678  ', 3, FIXED_YEAR);
    expect(res.isValid).toBe(true);
    expect(res.normalized).toBe('U72200DL2019PTC345678');
    expect(res.listingStatus).toBe('Unlisted');
    expect(res.stateName).toBe('Delhi');
    expect(res.yearOfIncorporation).toBe(2019);
    expect(res.companyType).toBe('Private Limited Company');
  });

  it('supports every configured MCA company type code', () => {
    for (const [code, label] of Object.entries(COMPANY_TYPES)) {
      const cin = `U72200KA2020${code}123456`;
      const res = decodeIdentifier(cin, 1, FIXED_YEAR);
      expect(res.isValid).toBe(true);
      expect(res.companyTypeCode).toBe(code);
      expect(res.companyType).toBe(label);
    }
  });

  it('supports all canonical Indian State & UT MCA codes', () => {
    for (const [code, name] of Object.entries(INDIAN_STATES)) {
      const cin = `U72200${code}2021PTC123456`;
      const res = decodeIdentifier(cin, 1, FIXED_YEAR);
      expect(res.isValid).toBe(true);
      expect(res.hasWarning).toBe(false);
      expect(res.stateName).toBe(name);
    }
  });

  it('handles boundary years 1850 and current year accurately', () => {
    expect(decodeIdentifier('U72200MH1850PTC000001', 1, FIXED_YEAR).isValid).toBe(true);
    expect(decodeIdentifier(`U72200MH${FIXED_YEAR}PTC000001`, 1, FIXED_YEAR).isValid).toBe(true);
    expect(decodeIdentifier('U72200MH1849PTC000001', 1, FIXED_YEAR).isValid).toBe(false);
    expect(decodeIdentifier(`U72200MH${FIXED_YEAR + 1}PTC000001`, 1, FIXED_YEAR).isValid).toBe(false);
  });
});

describe('decodeIdentifier — Alternate / Legacy State Codes (Accept + Flag)', () => {
  const cases: Array<[string, string, string]> = [
    ['TS', 'TG', 'Telangana'],
    ['UK', 'UR', 'Uttarakhand'],
    ['UA', 'UR', 'Uttarakhand'],
    ['OD', 'OR', 'Odisha'],
    ['CG', 'CT', 'Chhattisgarh'],
    ['DH', 'DN', 'Dadra & Nagar Haveli and Daman & Diu'],
  ];

  it.each(cases)(
    'accepts %s as valid with amber warning pointing to canonical %s (%s)',
    (alias, canonical, expectedName) => {
      const res = decodeIdentifier(`U72900${alias}2022PTC165432`, 1, FIXED_YEAR);
      expect(res.isValid).toBe(true);
      expect(res.status).toBe('valid');
      expect(res.hasWarning).toBe(true);
      expect(res.isLegacyStateCode).toBe(true);
      expect(res.stateCode).toBe(alias);
      expect(res.canonicalStateCode).toBe(canonical);
      expect(res.stateName).toBe(expectedName);
      expect(res.errors).toHaveLength(0);
      expect(res.warnings).toHaveLength(1);
      expect(res.warnings[0].message).toContain(alias);
      expect(res.warnings[0].message).toContain(canonical);

      const stateSegment = res.segments.find((s) => s.key === 'state');
      expect(stateSegment?.isWarning).toBe(true);
      expect(stateSegment?.tone).toBe('warning');
    },
  );
});

describe('decodeIdentifier — Valid LLPINs', () => {
  it('decodes hyphenated LLPIN', () => {
    const res = decodeIdentifier('AAA-1234', 1, FIXED_YEAR);
    expect(res.isValid).toBe(true);
    expect(res.entityType).toBe('LLP');
    expect(res.normalized).toBe('AAA-1234');
    expect(res.listingStatus).toBe('N/A');
    expect(res.stateName).toBe('N/A');
    expect(res.yearOfIncorporation).toBeNull();
    expect(res.companyType).toBe('Limited Liability Partnership');
  });

  it('normalizes lowercase non-hyphenated LLPIN to AAA-1234', () => {
    const res = decodeIdentifier('  aab5678  ', 2, FIXED_YEAR);
    expect(res.isValid).toBe(true);
    expect(res.entityType).toBe('LLP');
    expect(res.normalized).toBe('AAB-5678');
    expect(res.charCount).toBe(7);
  });
});

describe('decodeIdentifier — Pinpoint Error Diagnostics', () => {
  it('flags wrong length with exact character count', () => {
    const res = decodeIdentifier('U72200MH2019PTC123', 1, FIXED_YEAR);
    expect(res.isValid).toBe(false);
    expect(res.charCount).toBe(18);
    expect(res.errors[0].field).toBe('length');
    expect(res.errors[0].message).toContain('got 18');
  });

  it('collects multiple simultaneous errors on a 21-char invalid CIN', () => {
    const res = decodeIdentifier('X72A00XX2099ZZZ12345B', 1, FIXED_YEAR);
    expect(res.isValid).toBe(false);
    expect(res.errors).toHaveLength(6);
    const fields = res.errors.map((e) => e.field);
    expect(fields).toEqual(['listing', 'nic', 'state', 'year', 'ownership', 'roc']);
    expect(res.segments.every((s) => s.isError && s.tone === 'error')).toBe(true);
  });

  it('pinpoints invalid 1st char only', () => {
    const res = decodeIdentifier('P17110MH1973PLC019786', 1, FIXED_YEAR);
    expect(res.isValid).toBe(false);
    expect(res.errors).toHaveLength(1);
    expect(res.errors[0].field).toBe('listing');
  });

  it('pinpoints non-numeric NIC code', () => {
    const res = decodeIdentifier('U72A00KA2020PTC123456', 1, FIXED_YEAR);
    expect(res.isValid).toBe(false);
    expect(res.errors).toHaveLength(1);
    expect(res.errors[0].field).toBe('nic');
  });

  it('pinpoints invalid state code XX', () => {
    const res = decodeIdentifier('U72200XX2020PTC123456', 1, FIXED_YEAR);
    expect(res.isValid).toBe(false);
    expect(res.errors).toHaveLength(1);
    expect(res.errors[0].field).toBe('state');
    expect(res.errors[0].message).toContain('XX');
  });

  it('pinpoints future year', () => {
    const res = decodeIdentifier('U72200MH2099PTC123456', 1, FIXED_YEAR);
    expect(res.isValid).toBe(false);
    expect(res.errors[0].field).toBe('year');
    expect(res.errors[0].message).toContain('Future');
  });

  it('pinpoints unknown company type code', () => {
    const res = decodeIdentifier('U72200MH2020ZZZ123456', 1, FIXED_YEAR);
    expect(res.isValid).toBe(false);
    expect(res.errors[0].field).toBe('ownership');
    expect(res.errors[0].message).toContain('ZZZ');
  });

  it('pinpoints non-numeric RoC serial', () => {
    const res = decodeIdentifier('L17110MH1973PLC01978A', 1, FIXED_YEAR);
    expect(res.isValid).toBe(false);
    expect(res.errors[0].field).toBe('roc');
  });

  it('gives LLPIN-specific error for malformed 7/8-char LLPIN', () => {
    const res = decodeIdentifier('AB12-345', 1, FIXED_YEAR);
    expect(res.isValid).toBe(false);
    expect(res.entityType).toBe('LLP');
    expect(res.errors[0].field).toBe('format');
    expect(res.errors[0].message).toContain('AAA-1234');
  });

  it('handles very long single-line input (250+ chars) safely', () => {
    const huge = 'A'.repeat(260);
    const res = decodeIdentifier(huge, 1, FIXED_YEAR);
    expect(res.isValid).toBe(false);
    expect(res.charCount).toBe(260);
    expect(res.errors[0].message).toContain('got 260');
  });
});

describe('decodeBulkInput', () => {
  it('returns empty results cleanly for blank/whitespace input', () => {
    const out = decodeBulkInput('   \n\n\r\n   ');
    expect(out.results).toHaveLength(0);
    expect(out.summary).toEqual({
      totalNonEmpty: 0,
      totalChecked: 0,
      validCompanies: 0,
      validLlps: 0,
      warningsCount: 0,
      invalidCount: 0,
    });
  });

  it('skips blank lines, handles CRLF, and preserves every non-empty entry', () => {
    const input = [
      'L17110MH1973PLC019786',
      'AAA-1234',
      'aab5678',
      '',
      'U72900TS2022PTC165432',
    ].join('\r\n');

    const out = decodeBulkInput(input, { currentYear: FIXED_YEAR });
    expect(out.summary.totalNonEmpty).toBe(4);
    expect(out.summary.totalChecked).toBe(4);
    expect(out.summary.validCompanies).toBe(2);
    expect(out.summary.validLlps).toBe(2);
    expect(out.summary.warningsCount).toBe(1);
    expect(out.summary.invalidCount).toBe(0);
  });

  it('processes SAMPLE_ENTRIES with expected mix of valid, warnings, and invalid', () => {
    const out = decodeBulkInput(SAMPLE_ENTRIES.join('\n'), {
      currentYear: FIXED_YEAR,
    });
    expect(out.summary.totalChecked).toBe(16);
    expect(out.summary.validCompanies).toBe(8); // 6 standard + 2 alternate state warnings
    expect(out.summary.warningsCount).toBe(2);
    expect(out.summary.validLlps).toBe(2);
    expect(out.summary.invalidCount).toBe(6);
  });

  it('processes 1,000 lines quickly in the browser', () => {
    const lines = Array.from({ length: 1000 }, (_, i) => SAMPLE_ENTRIES[i % SAMPLE_ENTRIES.length]);
    const out = decodeBulkInput(lines.join('\n'), { currentYear: FIXED_YEAR });
    expect(out.summary.totalChecked).toBe(1000);
    expect(out.processingMs).toBeLessThan(500);
  });
});
