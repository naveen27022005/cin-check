import { describe, expect, it } from 'vitest';
import { decodeBulkInput } from './decoder';
import {
  buildCsvContent,
  formatResultsAsJson,
  formatValidResultsForClipboard,
} from './export';

const FIXED_YEAR = 2026;

describe('export utilities', () => {
  it('builds RFC-4180 CSV and neutralizes formula-injection prefixes', () => {
    const input = [
      'L17110MH1973PLC019786',
      'U72900TS2022PTC165432',
      '=CMD|"/C calc"!A0',
      '+123456',
      '-EVIL',
      '@SUM(1,1)',
      'AAA-1234',
    ].join('\n');

    const { results } = decodeBulkInput(input, { currentYear: FIXED_YEAR });
    const csv = buildCsvContent(results);
    const lines = csv.split('\r\n');

    expect(lines[0]).toContain('Normalized Identifier');
    expect(lines[0]).toContain('Has Alternate Code Flag');
    expect(lines).toHaveLength(8); // header + 7 rows

    // Flagged TS row marked Valid + Yes
    expect(lines[2]).toContain('U72900TS2022PTC165432');
    expect(lines[2]).toContain(',Valid,Yes,');

    // Formula-injection prefixes neutralized with leading apostrophe (RFC-4180 quotes only when needed)
    expect(lines[3]).toContain(`"'=CMD|""/C calc""!A0"`);
    expect(lines[4]).toContain(`,'+123456,`);
    expect(lines[5]).toContain(`,'-EVIL,`);
    expect(lines[6]).toContain(`"'@SUM(1,1)"`);
  });

  it('formats only valid entries for clipboard and notes flagged alternate codes', () => {
    const input = [
      'L17110MH1973PLC019786',
      'U72900TS2022PTC165432',
      'AAA-1234',
      'INVALID_ENTRY',
    ].join('\n');

    const { results } = decodeBulkInput(input, { currentYear: FIXED_YEAR });
    const text = formatValidResultsForClipboard(results);
    const lines = text.split('\n');

    expect(lines).toHaveLength(4); // header + 3 valid entries (INVALID_ENTRY excluded)
    expect(text).toContain('L17110MH1973PLC019786');
    expect(text).toContain('U72900TS2022PTC165432');
    expect(text).toContain('Flagged code (TS→TG)');
    expect(text).toContain('AAA-1234');
    expect(text).not.toContain('INVALID_ENTRY');
  });

  it('serializes decoded results as valid JSON with warnings and errors arrays', () => {
    const input = ['U72900OD2018PTC029411', 'U72200XX2099ZZZ123456'].join('\n');
    const { results } = decodeBulkInput(input, { currentYear: FIXED_YEAR });
    const parsed = JSON.parse(formatResultsAsJson(results)) as Array<{
      normalized: string;
      status: string;
      hasWarning: boolean;
      warnings: string[];
      errors: string[];
    }>;

    expect(parsed).toHaveLength(2);
    expect(parsed[0].status).toBe('valid');
    expect(parsed[0].hasWarning).toBe(true);
    expect(parsed[0].warnings[0]).toContain('OD');
    expect(parsed[1].status).toBe('invalid');
    expect(parsed[1].errors.length).toBeGreaterThanOrEqual(3);
  });
});
