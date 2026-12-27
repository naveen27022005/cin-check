# CIN & LLPIN Checker — Complete Chat Export

**Exported on:** December 27, 2026  
**Topic:** Understanding CIN/LLPIN, System Design, Tech Stack, Anti-Gravity Build Prompts, Google Stitch UI Prompt, and Internship Assignment Evaluation

---

## 1. What is a CIN, a CIN consists of what?

**User:**  
What is a CIN, a CIN consists of what?

**Gemini:**  
A **CIN (Corporate Identification Number)** is a unique 21-digit alphanumeric code assigned to every company registered in India by the Registrar of Companies (RoC), operating under the Ministry of Corporate Affairs (MCA). It is used to track a company's identity, legal status, and regulatory filings.

### What a CIN Consists Of
Using an example like **L17110MH1973PLC019786**, the 21 characters are broken down into six distinct parts:

| Position | Example | Meaning |
| :--- | :--- | :--- |
| **1st character** | `L` | **Listing Status:** **L** if the company is listed on a stock exchange, or **U** if it is unlisted. |
| **Next 5 digits** | `17110` | **Industry Code:** Indicates the sector or economic activity of the company based on the National Industrial Classification (NIC) code. |
| **Next 2 letters** | `MH` | **State Code:** Represents the Indian state or union territory where the company's registered office is located (e.g., `MH` for Maharashtra, `TN` for Tamil Nadu, `KA` for Karnataka, `DL` for Delhi). |
| **Next 4 digits** | `1973` | **Year of Incorporation:** The calendar year in which the company was officially registered. |
| **Next 3 letters** | `PLC` | **Ownership / Company Type:** Shows the legal structure of the company (e.g., `PTC` for Private Limited, `PLC` for Public Limited, `GOI` for Government of India company, `NPL` for Non-Profit/Section 8 company, `FTC` for Foreign subsidiary). |
| **Last 6 digits** | `019786` | **Registration Number:** The unique serial number allotted to the company by the Registrar of Companies at the time of registration. |

---

## 2. What is LLP and LLPIN and how they relate with CIN?

**User:**  
What is LLP and LLPIN and how they relate with CIN?

**Gemini:**  

### What is an LLP?
A **Limited Liability Partnership (LLP)** is a business structure in India governed by the Limited Liability Partnership Act, 2008. It combines the flexibility of a traditional partnership with the **limited liability protection** of a company. This means the LLP is a separate legal entity, and partners are not personally liable for the business's debts or another partner's misconduct beyond their agreed contribution.

### What is an LLPIN?
An **LLPIN (Limited Liability Partnership Identification Number)** is a unique **7-character alphanumeric code** assigned to every LLP registered in India by the Registrar of Companies (RoC) under the Ministry of Corporate Affairs (MCA). 

Unlike a CIN, it doesn't pack details like state, industry, or incorporation year—it is simply a sequential registration ID formatted with three letters followed by a hyphen and four digits (for example, `AAA-1234`).

### How LLPIN Relates to CIN
Both CIN and LLPIN are issued by the same regulator—the **Ministry of Corporate Affairs (MCA)**—to uniquely identify registered business entities in India and track their compliance filings. They are mutually exclusive depending on how the business is registered:

| Feature | CIN | LLPIN |
| :--- | :--- | :--- |
| **Issued To** | Companies (Private Limited, Public Limited, OPC, Section 8, etc.) | Limited Liability Partnerships (LLPs) |
| **Governing Law** | Companies Act, 2013 | Limited Liability Partnership Act, 2008 |
| **Format & Length** | 21-character alphanumeric code | 7-character alphanumeric code (e.g., `AAA-1234`) |
| **Information Embedded** | Listing status, industry, state, year, company type, and serial number | None—purely a sequential registration number |
| **Where Used** | MCA portal filings, invoices, letterheads, annual returns | MCA portal filings, official correspondence, LLP agreements, annual returns |

In short, an entity has **either** a CIN (if it is a company) **or** an LLPIN (if it is an LLP), never both—though if an LLP converts into a Private or Public Limited company later on, its LLPIN is retired and it is issued a new 21-digit CIN.

---

## 3. So, how does a CIN checker works?

**User:**  
So, how does a CIN checker works?

**Gemini:**  
A **CIN checker** (whether it's the official MCA portal or a third-party verification tool) works by running a combination of **format validation** and **live database lookups** against the Ministry of Corporate Affairs (MCA) records.

### How It Works Step-by-Step

1. **Syntax & Format Validation**  
   Before querying any server, the checker verifies that the entered string follows the exact 21-character structure:
   * First character must be `L` or `U`.
   * Followed by 5 digits (NIC code).
   * Followed by 2 valid state/UT letters (e.g., `MH`, `DL`, `TN`, `KA`).
   * Followed by a valid 4-digit year.
   * Followed by a 3-letter company type code (e.g., `PTC`, `PLC`, `OPC`, `GOI`).
   * Ending with 6 numeric digits.
   *(If you enter an LLPIN like `AAA-1234`, a combined checker automatically routes it to the LLP lookup format instead.)*

2. **Database Lookup (MCA Master Data)**  
   Once the format passes, the tool queries the **MCA V3 portal's Master Data database** (either directly on `mca.gov.in` or via authorised APIs/cached datasets used by third-party platforms). If you don't know the CIN, many checkers let you search by the **company name** to pull up matching CINs first.

3. **Data Parsing & Verification Output**  
   The checker retrieves and displays the company's live regulatory profile so you can verify it before doing business, including:
   * **Exact legal name** and **company status** (e.g., Active, Struck Off, Under Liquidation, Dormant).
   * **Date of incorporation** and **Registrar of Companies (RoC)** jurisdiction.
   * **Registered office address** and official email ID.
   * **Authorised & paid-up capital** and whether the company is listed or unlisted.
   * **Date of last AGM** and last filed balance sheet (useful for checking compliance).
   * **Current directors / signatories** along with their DIN (Director Identification Number).

4. **Cross-Checking Red Flags**  
   Businesses, banks, and lenders use CIN checkers to spot inconsistencies—for example, confirming that the name on an invoice matches the registered legal name, ensuring the company isn't "Struck Off," or checking if it is actually listed on a stock exchange when the CIN starts with `L`.

*(Note: Official MCA Master Data is free to view, while third-party sites often layer extra features on top—like automated API integrations for KYC onboarding, financial summaries, or credit risk scores—by pulling from MCA filings.)*

---

## 4. System Design, Features & Possible Outputs

**User:**  
Ok, now i need to build a cin checker web application, so that give me a system design, its features, possible outputs (both success and failure outputs)

**Gemini:**  
Here is a complete blueprint for building a **CIN (and LLPIN) Checker web application**, covering its architecture, core features, and every possible success and failure output you should handle.

### 1. System Design & Architecture
```text
[User Browser / Frontend (React / Next.js)]
        │  HTTPS (REST API)
        ▼
[API Gateway / Rate Limiter (Redis)]
        │
        ▼
[Backend Service (Node.js / FastAPI)]
   ├── 1. Input Sanitizer & Regex Validator (CIN vs. LLPIN)
   ├── 2. Decoder Engine (Extracts State, Year, Type, NIC)
   ├── 3. Cache Layer (Redis / PostgreSQL with TTL)
   └── 4. Verification Adapter (Calls MCA V3 Data API Provider)
        │
        ▼
[External MCA V3 Data API Provider (e.g., Decentro, Meon, Verizol, API Sathi)]
        │
        ▼
[Audit Log & Analytics DB (PostgreSQL)]
```

* **Frontend:** Single-page input with live character-by-character formatting, a visual 6-part CIN breakdown bar, company profile card, director table, and PDF/CSV export button.
* **API Gateway & Security:** Enforces rate limiting (e.g., 20 requests/min per IP), CORS, CAPTCHA, and 256-bit SSL encryption.
* **Validation & Decoder Engine:** Runs zero-cost regex checks and parses the 21 characters locally before making any paid API call.
* **Caching Layer:** Company master data doesn't change every minute. Caching verified responses in Redis/PostgreSQL for **24 hours** cuts latency to `<50ms` and saves significantly on per-call API fees.
* **Verification Adapter:** Wraps third-party MCA V3 Data APIs behind an adapter so you can switch providers or add a fallback.

### 2. Core Features
* **MVP:** Dual Identifier Detection (CIN vs. LLPIN), Instant Format Decoder, Live MCA Master Data Lookup, Company Name Search (Reverse Lookup).
* **V2:** Director & Signatory Details, Compliance & Red-Flag Checker, Bulk CSV Verification, Exportable Verification Report.

### 3. Possible Outputs
* **Success (`200 OK`):** Exact Match — Active Company (JSON with decoded 6 parts), Match Found — Non-Active / Risk Status (Active, Strike Off, Under Process, Under Liquidation, Dormant), LLPIN Match Found, Name Search — Multiple Matches.
* **Failures:** `400 INVALID_LENGTH`, `400 INVALID_FORMAT`, `400 INVALID_YEAR`, `404 CIN_NOT_FOUND`, `429 RATE_LIMIT_EXCEEDED`, `502 PROVIDER_ERROR`, `504 UPSTREAM_TIMEOUT`, `500 INTERNAL_ERROR`.

---

## 5. Recommended Tech Stack

**User:**  
So, in order to make this application, what are the tech stackswe're gonna use?

**Gemini:**  
Recommended full-stack options across layers:
* **Frontend:** Next.js (App Router) + React + TypeScript (or Vite + React)
* **UI & Styling:** Tailwind CSS + shadcn/ui
* **Backend API:** Node.js + Fastify (or FastAPI in Python)
* **Caching & Rate Limiting:** Redis (e.g., Upstash)
* **Database:** PostgreSQL (Supabase/Neon) or MongoDB
* **MCA Data API:** Decentro, Eko, Perfios, or PeriOne
* **Background Jobs:** BullMQ / Celery
* **Export & Reports:** Puppeteer / `@react-pdf/renderer` / `papaparse`
* **Deployment:** Vercel (Frontend) + Railway / Render (Backend & DB)

---

## 6. Evaluating Your Proposed Tech Stack (React + Vite, FastAPI, MongoDB, Vercel)

**User:**  
So, i need to build the CIN checker application, which should get the input as CIN or LLPIN, where it checks and gives the appropriate output, as you mentioned in previous conversations, follow the similiar system design as you given in the same prevous conversations, considering all you give the opinion of using this tech stack

Fromtend: react+vite  
Backend: restapi/fastapi  
DB: mongodb  
deployment: vercel

give me with suitable reasoning, or in the above mentioned, give the changes if u needed

**Gemini:**  
Your proposed stack (**React + Vite, FastAPI, MongoDB, Vercel**) is a **very strong and practical choice**, with two small adjustments:
1. **Frontend (React + Vite):** Keep it. Ultra-fast SPA; pair with TypeScript + Tailwind CSS.
2. **Backend (FastAPI):** Strong choice. Built-in Pydantic validation, async `httpx`, and auto-generated Swagger docs.
3. **Database (MongoDB):** Great fit for nested/varying CIN & LLPIN JSON payloads. Use a **24-hour TTL index** on `last_verified_at` (`expireAfterSeconds: 86400`) to skip Redis for MVP.
4. **Deployment (Vercel):** Host **React + Vite** on **Vercel**, and host **FastAPI** on **Render** or **Railway** to avoid serverless cold starts and timeouts. Host MongoDB on **MongoDB Atlas**.

---

## 7. Initial Anti-Gravity Build Prompt (Full-Stack + Reference Image Gradient)

**User:**  
Ok, so based on this, give the prompt so that when i paste in anti-gravity, it makes the project in singleshot, without making any mistakes, mention the all functionalities, system design, tech stack i'm going to use, and use thie color gradient and formatting as like in the attached image, give the prompt both in text and in .md format

**Gemini:**  
Generated the complete `cin_checker_antigravity_prompt.md` file and plain text prompt matching the lavender-to-peach ambient gradient, repeating `+` grid background, `#9B51B5` purple accent, `React + Vite + FastAPI + MongoDB` stack, dual CIN/LLPIN validation, Mock Mode fallback, and JSON success/failure contracts.

---

## 8. Adding `ai-chats/` Markdown Logging Requirement

**User:**  
Also, in the prompt, add this thing, also it needs to save the chats made with the antigravity, should also be saved under the folder ai-chats those chats should be in .md format, add this in both text and .md format and updaate those prompts

**Gemini:**  
Updated both the `.md` artifact and plain text prompt to require saving all Anti-Gravity chats, prompts, and responses in Markdown (`.md`) format under a root-level `ai-chats/` folder (e.g., `ai-chats/01-initial-build.md`).

---

## 9. Adding Mandatory Stage-by-Stage Approval Workflow

**User:**  
Add also this to the prompt and re-edit the text file and .md file: It should clearly explain the stages of application development, every step should proceed after my approval, add this as a mandatory step in the prompt

**Gemini:**  
Updated both the `.md` artifact and plain text prompt with a mandatory **6-Stage Development Workflow** where Anti-Gravity must stop, summarize its plan/output, and wait for explicit user approval before moving to the next stage:
* Stage 1 — Requirement Analysis & Architecture Confirmation
* Stage 2 — Project Scaffolding & AI Chat Logging Setup
* Stage 3 — Backend Development (FastAPI + MongoDB)
* Stage 4 — Frontend Development (React + Vite + Tailwind)
* Stage 5 — Integration, Testing & Verification
* Stage 6 — Documentation, Deployment Prep & Final Chat Log

---

## 10. Google Stitch UI Prompt

**User:**  
Based on this, just give the prompt to stitch to make an example ui for this application

**Gemini:**  
Provided a concise, ready-to-paste prompt for **Google Stitch** specifying the white canvas with repeating `+` grid, lavender-to-peach ambient glow, `#9B51B5` primary accent, navbar, hero headline, elevated search card, quick-try pills, 6-part CIN decoder strip, and verified company result card.

---

## 11. Reviewing the Actual Internship Assignment Brief

**User:**  
This is the given task for me, whether we are solving this problem, or wediving deeply into it? *(Attached screenshot of "The task: build a CIN checker")*

**Gemini:**  
Honestly: **we were over-engineering the core task by diving too deep into backend/API infrastructure.**

The actual task requires:
* A **single web page** where someone pastes a **list of CINs and LLPINs, one per line** (bulk input).
* Decodes and returns: Valid or not (with exact reason), Company or LLP, Listed or unlisted, State, Year of incorporation, Company type.
* **Zero API or Database required** — 100% client-side decoding works offline and deploys on GitHub Pages, Vercel, or Netlify.
* Heavy emphasis on **design, clarity, mobile + laptop responsiveness, and edge cases** (empty, wrong, or very long input).

Recommended skipping FastAPI, MongoDB, and paid/mock APIs and focusing purely on a polished **React + Vite + TypeScript + Tailwind CSS** client-side bulk checker.

---

## 12. Confirming Mobile & Laptop Compatibility with React + Vite + Vercel

**User:**  
So, i need this project to be working flawlessly in both mobile phones and laptops, so using react+vite and vercel app is ok?

**Gemini:**  
Yes—**React + Vite deployed on Vercel** is ideal. Mobile & laptop responsiveness comes from Tailwind CSS breakpoints (`sm:`, `md:`, `lg:`): crisp table on laptops, stacked cards on phones with `min-h-[44px]` touch targets. With no backend, everything runs instantaneously in the browser.

---

## 13. Streamlined Client-Side Anti-Gravity Prompt

**User:**  
ok, then make the prompt to fulfill this task so that anti-gravity does this without any flaws

**Gemini:**  
Generated the streamlined, zero-overengineering Anti-Gravity prompt focused 100% on the actual assignment:
* Pure client-side React + Vite + TypeScript + Tailwind CSS on Vercel (no backend/DB/paid API)
* Mandatory 6-stage approval workflow
* Bulk multi-line textarea with sample list & clear buttons
* Pinpoint TypeScript decoder (`src/lib/decoder.ts`) covering all 36 Indian states/UTs and company types
* Exact error diagnostics highlighting broken characters
* Desktop table + mobile stacked cards
* Summary pills, filter tabs, export/copy utilities
* Edge-case handling for empty, wrong, and very long inputs (200+ char lines & 500+ line pastes)
* `ai-chats/` Markdown logging

---

## 14. Understanding Vitest & Export/Copy Buttons

**User:**  
Good to include Vitest for unit tests in Stage 3 and both Copy Valid Results + Copy JSON + Export CSV?  
What this questioon really mean? How vitests are being used here, and what are copied in json and in csv files?

**Gemini:**  
Explained that it's safe to reply **"Yes, include both"**:
* **Vitest:** Automated unit testing tool built for Vite that verifies `src/lib/decoder.ts` against valid CINs, valid LLPINs, and broken edge cases in under a second.
* **Copy Valid Results:** Plain-text readable list of valid entries copied to clipboard.
* **Copy JSON:** Structured array of all decoded entries (valid + invalid) with error reasons.
* **Export CSV:** Downloads a spreadsheet (`.csv`) openable in Excel/Google Sheets with every checked row and error reason.

---

## 15. Explaining Each of the 6 Stages

**User:**  
Explain me what each stage will be doing?

**Gemini:**  
Gave a plain-English breakdown of each stage and what to check before approving:
1. **Stage 1 — Requirement & Edge-Case Analysis:** Confirm decoding rules, lookup maps, layout, and folder structure before coding.
2. **Stage 2 — Project Scaffolding & AI Chat Logging Setup:** Initialize React + Vite + TypeScript + Tailwind and create `ai-chats/01-initial-build.md`.
3. **Stage 3 — Pure TypeScript Decoder & Validation Engine:** Build `src/lib/decoder.ts`, lookup maps, pinpoint errors, and run Vitest unit tests.
4. **Stage 4 — UI Development:** Build the `filesure.in`-inspired hero, bulk textarea, summary bar, desktop table, mobile stacked cards, and export buttons.
5. **Stage 5 — Edge-Case Testing & Responsive Polish:** Verify empty, wrong, and very long inputs across phone (`~375px`) and laptop (`~1280px+`) viewports.
6. **Stage 6 — Deployment Prep & Final Chat Log:** Add `vercel.json`, `README.md`, run `npm run build`, and finalize `ai-chats/*.md`.