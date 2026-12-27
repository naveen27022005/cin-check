# CINCheck — Bulk CIN & LLPIN Checker

A fast, client-side **Bulk CIN & LLPIN Checker** built for Indian Chartered Accountants, lawyers, compliance teams, and founders. Validate and decode corporate identifiers instantly in the browser — **no backend, no database, and no paid API required**.

---

## Features

- **Bulk Multi-Line Input:** Paste CINs and LLPINs (one per line). Automatically trims whitespace, skips blank lines, normalizes lowercase input, and displays live entry count.
- **One-Click Sample List:** Loads a realistic mixed dataset covering Listed/Unlisted Companies, OPC, Government Companies, Section 8 Non-Profits, alternate state code flags, LLPs, malformed entries, and a very long string.
- **Pinpoint Positional Diagnostics:** For 21-character invalid CINs, collects **all** simultaneous errors (not just the first), highlights every broken segment in red, and gives plain-English fix guidance.
- **Alternate / Legacy State Code Highlighting:** Codes such as `TS`, `UK`, `UA`, `OD`, `CG`, and `DH` are **accepted as valid** and flagged with an amber warning badge and explanation pointing to the canonical MCA code (`TG`, `UR`, `OR`, `CT`, `DN`/`DD`).
- **Interactive Segment Breakdown & Anatomy Legend:** Color-coded 6-segment CIN pills with hover tooltips (including 2-digit NIC industry division hints) and an interactive anatomy strip.
- **Responsive Design (Phone & Desktop):**
  - **Desktop (`md:`+):** Sortable table with segment breakdown, status badges, NIC context, and inline error/warning diagnostics.
  - **Mobile (`< md`):** Stacked cards with zero horizontal overflow, balanced 2×2 filter tabs, `min-h-[44px]` touch targets, and `16px` inputs to prevent iOS Safari auto-zoom.
- **Large List & Long String Handling:** Memoized bulk decoding, 50-row pagination, live search, status filter tabs (`All`, `Valid`, `Flagged`, `Invalid`), and safe `break-all` truncation with an expand/collapse toggle for long malformed strings.
- **Export & Clipboard Utilities:**
  - **Export CSV:** RFC-4180 compliant with spreadsheet formula-injection protection.
  - **Copy Valid:** Copies valid entries as clean tab-separated text (ready for Excel/Sheets).
  - **JSON:** Copies the complete decoded payload as formatted JSON.
- **Interactive Ambient Background:** Pure white canvas with a lavender-to-peach radial glow and a two-layer repeating `+` grid with a GPU-friendly cursor-following spotlight (`requestAnimationFrame` + CSS custom properties, disabled automatically on touch-only and `prefers-reduced-motion` devices).

---

## Decoding Rules

### CIN (21 characters)
`^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$`

| Position | Length | Segment | Values |
|---|---|---|---|
| 1 | 1 | Listing Status | `L` (Listed), `U` (Unlisted) |
| 2–6 | 5 | NIC Industry Code | 5 numeric digits (mapped with 2-digit division label) |
| 7–8 | 2 | State / UT Code | All 36 Indian States & UTs (37 canonical MCA codes + 6 flagged alternates) |
| 9–12 | 4 | Year of Incorporation | `1850` to current year |
| 13–15 | 3 | Company Type | `PTC`, `PLC`, `OPC`, `GOI`, `SGC`, `NPL`, `FTC`, `ULL`, `ULT`, `GAP`, `GAT` |
| 16–21 | 6 | RoC Serial Number | 6 numeric digits |

### LLPIN (7 alphanumeric characters, optional hyphen)
`^[A-Z]{3}-?[0-9]{4}$` (normalized display: `AAA-1234`)
- Entity Type: `LLP`
- Listing Status / State / Year: `N/A` (not encoded in LLPIN)
- Company Type: `Limited Liability Partnership`

> **Note:** This tool validates and decodes the **structure** of CINs and LLPINs locally. Always verify active legal status and master data on the official MCA portal for statutory filings.

---

## Tech Stack

- **React 18** + **Vite 6** + **TypeScript 5.7**
- **Tailwind CSS 3.4** + **Lucide React**
- **Vitest 2.1** (unit tests)
- **Fonts:** Inter & Spline Sans Mono

---

## Project Structure

```text
CINCheker/
├── ai-chats/                       # Complete AI chat logs & initial prompt
│   ├── 01-initial-build.md         # Full staged build log & decisions
│   ├── interactive-grid-effect.md  # Interactive plus-grid spotlight log
│   ├── Gemini chat 1.md
│   ├── Gemini chat 2.md
│   ├── Gemini chat 3.md
│   └── initial prompt.txt
├── src/
│   ├── components/
│   │   ├── CinAnatomyLegend.tsx
│   │   ├── EmptyState.tsx
│   │   ├── HeroInput.tsx
│   │   ├── InteractivePlusGrid.tsx
│   │   ├── Navbar.tsx
│   │   ├── ResultsCards.tsx
│   │   ├── ResultsTable.tsx
│   │   ├── SegmentBreakdown.tsx
│   │   ├── StatusBadge.tsx
│   │   └── SummaryBar.tsx
│   ├── lib/
│   │   ├── constants.ts            # State/UT map, aliases, company types, NIC hints, samples
│   │   ├── decoder.ts              # Pure TypeScript CIN/LLPIN decoder & bulk runner
│   │   ├── decoder.test.ts         # Decoder unit tests
│   │   ├── export.ts               # CSV export & clipboard helpers
│   │   └── export.test.ts          # Export utility unit tests
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Run unit tests
npm test

# Type-check & build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Deploying via GitHub + Vercel

1. Push this repository to GitHub (making sure `ai-chats/` is committed alongside `src/`).
2. Open [Vercel](https://vercel.com), click **Add New → Project**, and import your GitHub repository.
3. Vercel automatically detects **Vite** and reads `vercel.json` (`npm run build`, output directory `dist`).
4. Click **Deploy**. Every future `git push` automatically redeploys your site.


**Live URL Link:**  https://cin-check.vercel.app/
