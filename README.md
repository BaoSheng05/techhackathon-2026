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
- **Mock University Proof Badge**: Shows how simulated academic evidence could become a career proof badge.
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

For hackathon judging, run the guarded demo server instead:

```bash
npm run demo:dev
```

It starts ProofPath on `http://127.0.0.1:3001`, probes `/api/health`, and automatically restarts the local Next.js demo server if the health check fails repeatedly. The app also includes a floating **Demo Rescue** button that performs a health check, refreshes server-rendered data, and reloads the current page.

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

## Semantic Search Setup Guide

`/semantic-search` works out-of-the-box using mock local similarity. To upgrade and enable real embedding search with **OpenAI embeddings** and **Supabase pgvector**, follow these setup steps:

### 1. Create a Supabase Project
- Sign in to [Supabase](https://supabase.com) and create a new project.
- Obtain your **Project URL** and **service_role API key** from the project's **Settings > API** page.

### 2. Configure the Database Schema
- Open the **SQL Editor** in your Supabase Dashboard.
- Copy and run the entire contents of [supabase/semantic-search.sql](file:///d:/Talentbank%20Tech%20Hackathon/techhackathon-2026/supabase/semantic-search.sql). This will:
  - Enable the `vector` extension.
  - Create the tables `proofpath_jobs`, `proofpath_candidates`, and `proofpath_knowledge_chunks` with 1536-dimensional vector columns.
  - Set up `match_jobs`, `match_candidates`, and `match_knowledge_chunks` SQL functions with default similarity thresholds of `0.3`.

### 3. Add Environment Variables
- Create a `.env.local` file in the root of your project directory.
- Add the following environment variables:
  ```env
  OPENAI_API_KEY=your-openai-api-key-here
  SUPABASE_URL=https://your-project-id.supabase.co
  SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
  ```
  > [!IMPORTANT]
  > **Security Warning:** Always use the `SUPABASE_SERVICE_ROLE_KEY` exclusively server-side. Never expose it to the browser or prefix it with `NEXT_PUBLIC_`.

### 4. Seed the Database
- Run the seeding script to generate OpenAI embeddings and upsert them to Supabase:
  ```bash
  npm run seed:semantic
  ```

### 5. Run and Test Locally
- Start the Next.js dev server:
  ```bash
  npm run dev
  ```
- Navigate to `http://localhost:3000/semantic-search`.
- You will see the Mode badge display **"Real embeddings"** instead of "Mock fallback". Enter any query to perform semantic similarity matches.

---

## Troubleshooting

### 1. Missing Environment Variables
- **Symptom:** Mode stays as "Mock fallback" or seed script errors out with "Missing required environment variable(s)".
- **Fix:** Ensure the `.env.local` file exists in the project root (not inside `src/` or `app/`) and that the variable names match exactly. If running the seed script, make sure there are no syntax errors or trailing comments in `.env.local`.

### 2. Vector Extension Error
- **Symptom:** Running the SQL script fails with `failed to create extension "vector"`.
- **Fix:** pgvector requires Supabase or Postgres 15+. If self-hosting, ensure pgvector is installed on your Postgres instance. If using Supabase, extensions are pre-installed but need to be enabled using `create extension if not exists vector;`.

### 3. Dimension Mismatch
- **Symptom:** Query returns an error about mismatched dimensions (e.g., expected 1536, got 1536 or other numbers).
- **Fix:** ProofPath is configured to use OpenAI's `text-embedding-3-small` model, which generates 1536 dimensions. Ensure your database vector columns are declared as `vector(1536)` (as in the SQL template) and that your OpenAI API calls are not requesting a different dimension length.

### 4. Seed Script OpenAI Error
- **Symptom:** Seed script fails with `OpenAI embeddings request failed with status 401/429/500`.
- **Fix:**
  - `401 Unauthorized`: Verify that your `OPENAI_API_KEY` is correct, active, and has not expired.
  - `429 Too Many Requests`: Verify that your OpenAI account has a positive credit balance and has not hit rate limits.

### 5. Supabase Permission Error
- **Symptom:** Seeding fails with `Supabase upsert into proofpath_... failed with status 401` or database access is denied.
- **Fix:** Ensure you are using the **service_role** key (`SUPABASE_SERVICE_ROLE_KEY`) and NOT the anonymous key (`SUPABASE_ANON_KEY`), as the service role key is required to bypass Row Level Security (RLS) and write database rows directly.
