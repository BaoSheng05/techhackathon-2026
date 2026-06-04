# ProofPath

**Trust companies. Prove skills. Unlock careers.**

ProofPath is **Asia's Trust-and-Proof Career OS**. It helps students prove skills, verify company trust signals, detect risky internships, and make safer career decisions.

## Problem

Career platforms have three trust problems:

- Students cannot prove skills.
- Employers cannot prove job quality.
- Universities cannot prove graduate readiness.

Traditional job portals focus on listings and resumes. ProofPath adds a trust-and-proof layer around career decisions.

## Solution

ProofPath creates a trust-and-proof layer using:

- Career DNA Onboarding
- Proof Passport + Skill Proof-of-Work
- JD X-Ray Scanner
- Company Trust DNA Lite
- Internship Value Matrix
- ProofPath Score Dashboard

The MVP uses rule-based scoring, mock data, and simulated verification signals so it can be demoed safely in a hackathon setting.

## Student Features

- **Career DNA Profile**: Student onboarding that maps skills, evidence, workstyle, career direction, and blockers.
- **Proof Passport**: Tracks claimed, partially proven, proven, fading, stale, and missing skills.
- **Skill Proof-of-Work**: Deterministic micro-challenges that generate mock Skill Fingerprints.
- **ProofPath Score**: Rule-based readiness score with level mapping and next action guidance.
- **JD X-Ray Scanner**: Scans pasted job descriptions for clarity, salary transparency, mentor signal, overload risk, exploitation risk signals, and scam-like risk signals.
- **Internship Value Matrix**: Compares learning value against survival difficulty to recommend Apply Now, Repair First, Clarify First, or Avoid.

## Employer Features

- **Role DNA Compiler**: Converts a rough role description into required skills, hidden workstyle needs, suggested KPIs, and proof challenge ideas.
- **JD Quality Assistant**: Provides clarity improvement suggestions for internship descriptions.
- **Anonymous proof-based candidate cards**: Shows anonymized candidates based on ProofPath Score, proven skills, Skill Fingerprints, best-fit roles, and blockers.
- **Company Trust DNA**: Demonstrates simulated company trust signals and ghost job risk logic.

## University Features

- **Course-to-Career Compiler**: Maps mock courses and assignments to career proof.
- **Assignment Proof Extractor**: Extracts demo skills, proof type, suitable roles, and missing proof from assignment text.
- **University-Verified Proof Badge**: Shows how verified academic evidence could become a career proof badge.
- **Cohort Weakness Radar**: Displays mock employability proof gaps across a cohort.
- **Micro-Proof Sprint**: Shows a 7-day sprint model for turning coursework into Proof Passport evidence.

## MVP Scope

Implemented in this repo:

- Landing page with full ProofPath story and demo navigation.
- Career DNA Onboarding at `/onboarding`.
- ProofPath Score Dashboard at `/dashboard`.
- Proof Passport and Skill Proof-of-Work at `/proof-passport`.
- JD X-Ray Scanner with structured API at `/jd-xray`.
- Company Trust DNA Lite at `/company-trust`.
- Internship Value Matrix at `/value-matrix`.
- Employer Dashboard and Role DNA Compiler at `/employer`.
- University Dashboard at `/university`.
- Mock semantic search at `/semantic-search`, with a server-side upgrade path for embeddings when environment variables are configured.
- Shared TypeScript types, mock data, and modular rule-based logic in `types/`, `data/`, and `lib/`.

Important MVP boundary: all official verification data is simulated. ProofPath does not connect to real SSM, EPF, SOCSO, LHDN, university, payroll, tax, or government APIs in this MVP.

## Roadmap

- HR Karma Score
- Double Blind Match
- Salary Truth Engine
- Cohort Talent Index
- Real SSM / EPF / SOCSO integrations
- Career OS API
- Production semantic search
- Full RAG explanations and knowledge retrieval

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- ESLint
- Local mock data and localStorage for MVP state
- Optional server-side OpenAI embeddings path using `text-embedding-3-small`
- Optional Supabase pgvector schema and RPCs for future semantic search storage

## How To Run

Install dependencies:

```bash
npm install
```

Run the local dev server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

Run lint:

```bash
npm run lint
```

Build for production:

```bash
npm run build
```

## Demo Flow

Recommended judge demo path:

1. Landing: `/`
2. Onboarding: `/onboarding`
3. Dashboard: `/dashboard`
4. Proof Passport: `/proof-passport`
5. JD X-Ray: `/jd-xray`
6. Company Trust: `/company-trust`
7. Value Matrix: `/value-matrix`
8. Employer Dashboard: `/employer`
9. University Dashboard: `/university`

If available, also show:

- Mock semantic search: `/semantic-search`

## Semantic Search Notes

`/semantic-search` works without external services using mock local similarity. Real embedding search activates only on the server when these environment variables are set:

```bash
OPENAI_API_KEY=...
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
```

The client never calls OpenAI directly and no API keys should use the `NEXT_PUBLIC_` prefix.

To prepare Supabase, run the SQL in:

```txt
supabase/semantic-search.sql
```

Then seed mock embeddings into pgvector tables:

```bash
npm run seed:semantic
```

The seed script uses `text-embedding-3-small` to embed mock job descriptions, anonymous candidate proof summaries, and JD risk knowledge chunks. If the environment variables are missing, the app falls back to mock search and shows a development-only warning.
