import { useState } from 'react';
import { Info } from 'lucide-react';

interface AnatomyPart {
  id: string;
  sample: string;
  pos: string;
  title: string;
  detail: string;
  chipClass: string;
}

const CIN_PARTS: AnatomyPart[] = [
  {
    id: 'listing',
    sample: 'L',
    pos: 'Pos 1',
    title: 'Listing Status',
    detail: 'L = Listed on a stock exchange · U = Unlisted company.',
    chipClass: 'bg-segment-blue text-segment-on-blue border-blue-200',
  },
  {
    id: 'nic',
    sample: '17110',
    pos: 'Pos 2–6',
    title: 'NIC Industry Code',
    detail: '5-digit National Industrial Classification code describing the core business activity.',
    chipClass: 'bg-segment-teal text-segment-on-teal border-teal-200',
  },
  {
    id: 'state',
    sample: 'MH',
    pos: 'Pos 7–8',
    title: 'State / UT Code',
    detail: '2-letter MCA state code (e.g., MH, DL, KA, TN, TG). Alternate codes like TS, UK, OD, CG are accepted with an amber flag.',
    chipClass: 'bg-segment-indigo text-segment-on-indigo border-indigo-200',
  },
  {
    id: 'year',
    sample: '1973',
    pos: 'Pos 9–12',
    title: 'Year of Incorporation',
    detail: '4-digit year the entity was registered (valid range: 1850 to current year).',
    chipClass: 'bg-primary-tint text-primary-on-tint border-purple-200',
  },
  {
    id: 'type',
    sample: 'PLC',
    pos: 'Pos 13–15',
    title: 'Company Type',
    detail: 'PTC (Private), PLC (Public), OPC (One Person), GOI (Union Govt), SGC (State Govt), NPL (Section 8), FTC (Foreign Sub), ULL/ULT (Unlimited).',
    chipClass: 'bg-segment-rose text-segment-on-rose border-rose-200',
  },
  {
    id: 'roc',
    sample: '019786',
    pos: 'Pos 16–21',
    title: 'RoC Serial Number',
    detail: '6-digit sequential registration number issued by the Registrar of Companies.',
    chipClass: 'bg-gray-100 text-gray-700 border-gray-200',
  },
];

export function CinAnatomyLegend() {
  const [activeId, setActiveId] = useState<string>('listing');
  const activePart = CIN_PARTS.find((p) => p.id === activeId) ?? CIN_PARTS[0];

  return (
    <section
      id="anatomy"
      aria-label="CIN and LLPIN anatomy reference"
      className="mx-auto max-w-4xl px-4 sm:px-6"
    >
      <div className="rounded-xl border border-line bg-surface p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-subtle">
            <Info className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Interactive CIN &amp; LLPIN Anatomy
          </div>
          <span className="font-mono text-xs text-ink-subtle">
            LLPIN format:{' '}
            <span className="rounded border border-purple-200 bg-primary-tint px-1.5 py-0.5 text-primary-on-tint">
              AAA
            </span>
            <span className="px-0.5 text-ink-subtle">-</span>
            <span className="rounded border border-indigo-200 bg-segment-indigo px-1.5 py-0.5 text-segment-on-indigo">
              1234
            </span>
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {CIN_PARTS.map((part) => {
            const isActive = part.id === activeId;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => setActiveId(part.id)}
                onMouseEnter={() => setActiveId(part.id)}
                className={`min-h-[44px] rounded-md border px-3 py-1.5 font-mono text-sm font-medium tracking-wider transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:min-h-[38px] sm:px-2.5 ${part.chipClass} ${
                  isActive ? 'ring-2 ring-primary/40 shadow-sm' : 'opacity-85 hover:opacity-100'
                }`}
              >
                {part.sample}
              </button>
            );
          })}
          <span className="mt-1 w-full text-xs text-ink-subtle sm:ml-1 sm:mt-0 sm:w-auto">
            Tap or hover a segment
          </span>
        </div>

        <div className="mt-3 flex flex-col gap-1 rounded-lg border border-line bg-surface-subtle px-3.5 py-2.5 text-xs sm:flex-row sm:items-center sm:gap-3 sm:text-sm">
          <div className="flex shrink-0 items-center gap-2">
            <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink-muted ring-1 ring-line">
              {activePart.pos}
            </span>
            <span className="font-semibold text-ink">{activePart.title}</span>
          </div>
          <p className="text-ink-muted">{activePart.detail}</p>
        </div>
      </div>
    </section>
  );
}
