"use client";

import { useMemo, useState } from "react";
import { ModuleHero } from "@/components/ModuleHero";
import { PageShell } from "@/components/PageShell";
import { anonymousCandidates, compileRoleDNA, exampleRoleInput, type AnonymousCandidate } from "@/lib/employer";

export default function EmployerPage() {
  const [jobTitle, setJobTitle] = useState(exampleRoleInput.title);
  const [roughJd, setRoughJd] = useState(exampleRoleInput.roughJd);
  const roleDNA = useMemo(() => compileRoleDNA(jobTitle, roughJd), [jobTitle, roughJd]);

  return (
    <PageShell>
      <ModuleHero
        eyebrow="Employer Dashboard"
        title="Write clearer roles. Find proof-first candidates."
        description="Employers can translate rough internship needs into Role DNA, proof-of-work challenges, KPIs, and anonymous verified candidate shortlists."
        noteTitle="MVP boundary"
        note="This dashboard uses simulated candidates and rule-based outputs. It does not expose real student names, university records, payroll data, or government verification."
      />

        <section className="grid gap-6 xl:grid-cols-[0.82fr_1.18fr]">
          <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Role DNA Compiler</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-normal">Describe the role roughly</h2>
            <label htmlFor="job-title" className="mt-5 block text-sm font-semibold text-ink/68">
              Job title
            </label>
            <input
              id="job-title"
              value={jobTitle}
              onChange={(event) => setJobTitle(event.target.value)}
              className="mt-2 w-full rounded-lg border border-ink/10 bg-mist px-4 py-3 text-sm font-semibold outline-none focus:border-fern"
            />
            <label htmlFor="rough-jd" className="mt-5 block text-sm font-semibold text-ink/68">
              Rough JD
            </label>
            <textarea
              id="rough-jd"
              value={roughJd}
              onChange={(event) => setRoughJd(event.target.value)}
              className="mt-2 min-h-48 w-full rounded-lg border border-ink/10 bg-mist p-4 text-sm leading-6 outline-none focus:border-fern"
            />
            <button
              type="button"
              onClick={() => {
                setJobTitle(exampleRoleInput.title);
                setRoughJd(exampleRoleInput.roughJd);
              }}
              className="mt-4 rounded-lg border border-fern/30 bg-white px-4 py-2 text-sm font-semibold text-fern"
            >
              Load example input
            </button>
          </article>

          <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Role DNA output</p>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              <OutputBlock title="Required skills" items={roleDNA.requiredSkills} />
              <OutputBlock title="Hidden workstyle" items={roleDNA.hiddenWorkstyleRequirements} />
            </div>

            <div className="mt-5 rounded-lg border border-citrine/30 bg-[#fffaf0] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">Recommended Proof Challenge</p>
              <p className="mt-3 text-lg font-semibold leading-7">{roleDNA.recommendedProofChallenge}</p>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <KpiCard label="Month 1" value={roleDNA.kpis.month1} />
              <KpiCard label="Month 3" value={roleDNA.kpis.month3} />
              <KpiCard label="Month 6" value={roleDNA.kpis.month6} />
            </div>

            <OutputBlock className="mt-5" title="JD clarity improvement suggestions" items={roleDNA.claritySuggestions} />
          </article>
        </section>

        <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Verified Candidate Cards</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-normal">Anonymous proof-first shortlist</h2>
            </div>
            <p className="text-sm text-ink/58">No real names. No resume-only claims.</p>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {anonymousCandidates.map((candidate) => (
              <CandidateCard key={candidate.id} candidate={candidate} />
            ))}
          </div>
        </section>
    </PageShell>
  );
}

function OutputBlock({ title, items, className = "" }: { title: string; items: string[]; className?: string }) {
  return (
    <div className={`rounded-lg border border-ink/10 bg-mist p-5 ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">{title}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-ink/70">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function KpiCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-ink p-4 text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-citrine">{label}</p>
      <p className="mt-3 text-sm font-semibold leading-6 text-white/82">{value}</p>
    </div>
  );
}

function CandidateCard({ candidate }: { candidate: AnonymousCandidate }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-mist p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">Anonymous candidate ID</p>
          <h3 className="mt-2 text-2xl font-semibold">{candidate.id}</h3>
        </div>
        <div className="rounded-lg bg-fern px-4 py-3 text-center text-white">
          <p className="text-2xl font-semibold">{candidate.proofPathScore}</p>
          <p className="text-xs font-semibold text-white/70">Score</p>
        </div>
      </div>

      <CardSection title="Proven skills" items={candidate.provenSkills} />
      <CardSection title="Skill fingerprints" items={candidate.skillFingerprints} />

      <div className="mt-5 grid gap-3">
        <InfoRow label="Best-fit role" value={candidate.bestFitRole} />
        <InfoRow label="Biggest blocker" value={candidate.biggestBlocker} />
        <InfoRow label="Recommended action" value={candidate.recommendedAction} />
      </div>
    </article>
  );
}

function CardSection({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">{title}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-ink/66">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">{label}</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-ink/70">{value}</p>
    </div>
  );
}
