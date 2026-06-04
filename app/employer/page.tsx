"use client";

import { useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { anonymousCandidates, compileRoleDNA, exampleRoleInput, type AnonymousCandidate } from "@/lib/employer";

export default function EmployerPage() {
  const [jobTitle, setJobTitle] = useState(exampleRoleInput.title);
  const [roughJd, setRoughJd] = useState(exampleRoleInput.roughJd);
  const [activeCandidate, setActiveCandidate] = useState<string | null>(null);
  const roleDNA = useMemo(() => compileRoleDNA(jobTitle, roughJd), [jobTitle, roughJd]);

  return (
    <PageShell>
      {/* Module Hero */}
      <header className="animate-fade-in grid gap-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-soft md:p-8 lg:grid-cols-[1fr_0.78fr]">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>💼</span> Employer Dashboard
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Write clearer roles. Find proof-first candidates.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink/65">
            Employers can translate rough internship needs into Role DNA, proof-of-work challenges, KPIs, and anonymous proof-first candidate shortlists.
          </p>
        </div>
        <div className="rounded-xl border border-citrine/30 bg-[#fffaf0] p-5">
          <p className="flex items-center gap-2 text-sm font-bold text-clay">
            <span>⚠️</span> MVP boundary
          </p>
          <p className="mt-3 text-sm leading-6 text-ink/65">
            This dashboard uses simulated candidates and rule-based outputs. It does not expose real student names, university records, payroll data, or government verification.
          </p>
        </div>
      </header>

      {/* Role DNA Compiler */}
      <section className="animate-fade-in grid gap-6 xl:grid-cols-[0.82fr_1.18fr]">
        <article className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>🧬</span> Role DNA Compiler
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight">Describe the role roughly</h2>

          <label htmlFor="job-title" className="mt-5 block text-sm font-bold text-ink/60">
            Job title
          </label>
          <input
            id="job-title"
            value={jobTitle}
            onChange={(event) => setJobTitle(event.target.value)}
            placeholder="e.g. Data Analyst Intern"
            className="mt-2 w-full rounded-xl border border-ink/10 bg-mist px-4 py-3 text-sm font-semibold outline-none transition focus:border-fern focus:bg-white focus:shadow-[0_0_0_3px_rgba(47,111,78,0.08)]"
          />

          <label htmlFor="rough-jd" className="mt-5 block text-sm font-bold text-ink/60">
            Rough JD description
          </label>
          <textarea
            id="rough-jd"
            value={roughJd}
            onChange={(event) => setRoughJd(event.target.value)}
            placeholder="Describe what the intern will do, the skills needed, learning opportunities..."
            className="mt-2 min-h-48 w-full rounded-xl border border-ink/10 bg-mist p-4 text-sm leading-6 outline-none transition focus:border-fern focus:bg-white focus:shadow-[0_0_0_3px_rgba(47,111,78,0.08)]"
          />

          <div className="mt-4 flex gap-3">
            <button
              id="load-example-employer"
              type="button"
              onClick={() => {
                setJobTitle(exampleRoleInput.title);
                setRoughJd(exampleRoleInput.roughJd);
              }}
              className="rounded-xl border border-fern/30 bg-white px-4 py-2.5 text-sm font-bold text-fern transition hover:border-fern hover:bg-fern/5"
            >
              Load example input
            </button>
            {(jobTitle !== exampleRoleInput.title || roughJd !== exampleRoleInput.roughJd) && (
              <button
                type="button"
                onClick={() => { setJobTitle(""); setRoughJd(""); }}
                className="rounded-xl border border-ink/10 px-4 py-2.5 text-sm font-semibold text-ink/55 transition hover:text-clay"
              >
                Clear
              </button>
            )}
          </div>

          <p className="mt-3 rounded-xl bg-fern/5 px-4 py-3 text-xs font-semibold text-fern">
            💡 Role DNA updates live as you type — no submit needed.
          </p>
        </article>

        <article className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>🔬</span> Role DNA output
          </p>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <OutputBlock title="🛠️ Required skills" items={roleDNA.requiredSkills} />
            <OutputBlock title="🧠 Hidden workstyle" items={roleDNA.hiddenWorkstyleRequirements} />
          </div>

          <div className="mt-5 rounded-xl border border-citrine/30 bg-[#fffaf0] p-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-clay">⭐ Recommended Proof Challenge</p>
            <p className="mt-3 text-lg font-bold leading-7">{roleDNA.recommendedProofChallenge}</p>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <KpiCard label="Month 1" value={roleDNA.kpis.month1} />
            <KpiCard label="Month 3" value={roleDNA.kpis.month3} />
            <KpiCard label="Month 6" value={roleDNA.kpis.month6} />
          </div>

          <OutputBlock className="mt-5" title="💡 JD clarity improvement suggestions" items={roleDNA.claritySuggestions} />
        </article>
      </section>

      {/* Anonymous Candidates */}
      <section className="animate-fade-in rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
              <span>👤</span> Simulated Candidate Cards
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight">Anonymous proof-first shortlist</h2>
          </div>
          <p className="rounded-xl bg-mist px-3 py-2 text-xs font-semibold text-ink/55">
            🔒 No real names · No resume-only claims
          </p>
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {anonymousCandidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              isActive={activeCandidate === candidate.id}
              onToggle={() => setActiveCandidate(activeCandidate === candidate.id ? null : candidate.id)}
            />
          ))}
        </div>
      </section>
    </PageShell>
  );
}

function OutputBlock({ title, items, className = "" }: { title: string; items: string[]; className?: string }) {
  return (
    <div className={`rounded-xl border border-ink/10 bg-mist p-5 ${className}`}>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">{title}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.length > 0 ? items.map((item) => (
          <span key={item} className="rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-ink/65 shadow-sm">
            {item}
          </span>
        )) : (
          <p className="text-xs font-semibold text-ink/40">Start typing to generate suggestions...</p>
        )}
      </div>
    </div>
  );
}

function KpiCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-ink p-4 text-white">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-citrine">{label} KPI</p>
      <p className="mt-2.5 text-sm font-semibold leading-6 text-white/80">{value}</p>
    </div>
  );
}

function CandidateCard({ candidate, isActive, onToggle }: { candidate: AnonymousCandidate; isActive: boolean; onToggle: () => void }) {
  return (
    <article className={`rounded-xl border p-5 transition-all ${isActive ? "border-fern/40 bg-[#eef8ef]" : "border-ink/10 bg-mist"}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/40">Anonymous candidate</p>
          <h3 className="mt-1.5 text-xl font-bold">{candidate.id}</h3>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <div className={`rounded-xl px-4 py-2 text-center ${candidate.proofPathScore >= 70 ? "bg-fern text-white" : "bg-ink text-white"}`}>
            <p className="text-2xl font-bold">{candidate.proofPathScore}</p>
            <p className="text-[10px] font-bold text-white/65">Score</p>
          </div>
        </div>
      </div>

      <CardSection title="✅ Proven skills" items={candidate.provenSkills} />
      <CardSection title="🔬 Skill fingerprints" items={candidate.skillFingerprints} />

      <div className="mt-4">
        <button
          type="button"
          onClick={onToggle}
          className="flex w-full items-center justify-between rounded-lg bg-white px-3 py-2.5 text-xs font-bold text-ink/60 transition hover:text-fern"
        >
          {isActive ? "Hide details ▲" : "View details ▼"}
        </button>

        {isActive && (
          <div className="animate-fade-in mt-3 grid gap-2.5">
            <InfoRow label="Best-fit role" value={candidate.bestFitRole} />
            <InfoRow label="Biggest blocker" value={candidate.biggestBlocker} />
            <InfoRow label="Recommended action" value={candidate.recommendedAction} />
          </div>
        )}
      </div>
    </article>
  );
}

function CardSection({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-4">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/40">{title}</p>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span key={item} className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-ink/62 shadow-sm">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white p-3">
      <p className="text-[10px] font-bold uppercase tracking-wide text-ink/40">{label}</p>
      <p className="mt-1 text-sm font-semibold leading-5 text-ink/65">{value}</p>
    </div>
  );
}
