# AGENTS.md

## Project

ProofPath is Asia's Trust-and-Proof Career OS.

Core slogan:

> Trust companies. Prove skills. Unlock careers.

ProofPath helps students prove skills, verify company trust signals, detect risky internships, and make better career decisions. Do not describe ProofPath as just a job portal. Always frame it as a Trust-and-Proof Career OS.

## MVP Scope

Build a realistic 28-day hackathon MVP. Keep the product focused, modular, and demo-ready.

Core MVP modules:

- Career DNA Onboarding
- Proof Passport + Skill Proof-of-Work
- JD X-Ray Scanner
- Company Trust DNA Lite
- Internship Value Matrix
- ProofPath Score Dashboard

Do not build the whole long-term system immediately. Prioritize a polished student-facing journey with mock data and rule-based scoring.

## Long-Term Roadmap

These are future layers, not MVP requirements:

- Employer Dashboard
- University Dashboard
- Course-to-Career Compiler
- Assignment Proof Extractor
- University-Verified Proof Badge
- Cohort Weakness Radar
- Semantic Search
- RAG
- Real SSM / EPF / SOCSO / university integrations

## Product Language And Safety

Use careful, non-definitive language when discussing company or internship risk.

Preferred language:

- "risk signal"
- "possible red flag"
- "should clarify"
- "may need verification"
- "simulated verification"
- "mock trust signal"

Avoid saying:

- A company is definitely fake
- A company is illegal
- A company is fraudulent
- ProofPath has verified real government, tax, payroll, or university records

ProofPath should surface trust and risk signals to help students ask better questions. It should not make definitive legal, fraud, employment, tax, or compliance claims.

## Integration Rules

Use simulated verification data only unless explicitly told otherwise by the project owner.

Do not claim or imply real integration with:

- SSM
- EPF
- SOCSO
- LHDN
- Universities
- Employer HR systems
- Payroll systems

Any UI or code related to verification must clearly be mock, demo, simulated, or rule-based for the MVP.

## Scoring Rules

Prefer rule-based scoring first.

AI explanations, semantic search, embeddings, and RAG are optional future layers. Do not make them required for core MVP functionality.

Scoring logic should be transparent and explainable. Put reusable scoring logic in `lib/`.

## Suggested Project Structure

Use this structure unless the repository establishes a different convention:

```txt
src/
  components/
  data/
  features/
    career-dna/
    proof-passport/
    jd-xray/
    company-trust/
    internship-value/
    score-dashboard/
  lib/
  types/
```

Guidelines:

- Put reusable UI in `components/`.
- Put mock data in `data/`.
- Put reusable business logic in `lib/`.
- Put shared TypeScript types in `types/`.
- Keep feature-specific code inside `features/`.
- Keep code modular and easy to demo.

## Coding Standards

- Use TypeScript types for core entities and scoring inputs/outputs.
- Keep rule engines pure where practical.
- Prefer small, composable functions over large mixed-responsibility modules.
- Avoid premature backend complexity unless needed for the demo.
- Do not connect real external APIs for the MVP.
- Keep UI clean, modern, responsive, and demo-ready.
- Make empty, loading, and error states presentable where relevant.

## Implementation Workflow

After every implementation:

1. Run lint/build/test commands if they are available.
2. Summarize changed files.
3. Call out any verification that could not be run.
4. Mention any mocked or simulated data involved in the change.

If no lint/build/test setup exists yet, say so clearly and avoid pretending verification passed.

