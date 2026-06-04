"use client";

import { useMemo, useState } from "react";
import { ModuleHero } from "@/components/ModuleHero";
import { PageShell } from "@/components/PageShell";
import { evaluateCompanyTrust, mockTrustCompanies, type EvaluatedCompanyTrust, type GhostJobRisk } from "@/lib/company-trust";

export default function CompanyTrustPage() {
  const [selectedCompanyId, setSelectedCompanyId] = useState(mockTrustCompanies[0].id);
  const selectedCompany = mockTrustCompanies.find((company) => company.id === selectedCompanyId) ?? mockTrustCompanies[0];
  const trustProfile = useMemo(() => evaluateCompanyTrust(selectedCompany), [selectedCompany]);

  return (
    <PageShell>
      <ModuleHero
        eyebrow="Company Trust DNA Lite"
        title="Check company trust signals before applying."
        description="Compare simulated company profile, contact, JD clarity, salary transparency, response, and ghost-job risk signals. This is a demo trust layer, not official verification."
        noteTitle="Simulated MVP trust layer"
        note="This page does not connect to real SSM, EPF, SOCSO, LHDN, tax, payroll, or government APIs. Official registry integrations are roadmap features."
      />

        <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <aside className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Company selector</p>
            <div className="mt-5 grid gap-3">
              {mockTrustCompanies.map((company) => (
                <button
                  key={company.id}
                  type="button"
                  onClick={() => setSelectedCompanyId(company.id)}
                  className={`rounded-lg border p-4 text-left transition ${
                    selectedCompanyId === company.id
                      ? "border-fern bg-mist"
                      : "border-ink/10 bg-white hover:border-fern/40 hover:bg-mist/60"
                  }`}
                >
                  <p className="font-semibold">{company.name}</p>
                  <p className="mt-1 text-sm text-ink/58">{company.industry}</p>
                  <p className="mt-3 text-xs font-semibold text-clay">{company.simulatedSsmStatus}</p>
                </button>
              ))}
            </div>
          </aside>

          <TrustProfilePanel profile={trustProfile} />
        </section>

        <section className="rounded-lg border border-citrine/30 bg-white p-5 text-sm leading-6 text-ink/66 shadow-soft">
          This is a simulated MVP trust layer. Official registry integrations are roadmap features. ProofPath surfaces
          trust signals, risk signals, and items students should clarify; it does not claim a company is fake, illegal,
          fraudulent, or officially verified.
        </section>
    </PageShell>
  );
}

function TrustProfilePanel({ profile }: { profile: EvaluatedCompanyTrust }) {
  return (
    <section className="flex flex-col gap-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
        <article className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Selected company</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal md:text-4xl">{profile.name}</h2>
              <p className="mt-2 text-sm font-semibold text-ink/58">
                {profile.industry} · {profile.location}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-ink/66">{profile.description}</p>
            </div>
            <TrustBadge badge={profile.trustBadge} />
          </div>
        </article>

        <article className="rounded-lg border border-ink/10 bg-ink p-6 text-white shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-citrine">Trust Score</p>
          <p className="mt-4 text-6xl font-semibold">{profile.trustScore}</p>
          <p className="mt-1 text-sm font-semibold text-white/62">/ 100</p>
          <p className="mt-5 text-sm leading-6 text-white/68">Computed from simulated dimensions and ghost-job risk.</p>
        </article>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {profile.dimensions.map((dimension) => (
          <DimensionCard key={dimension.label} label={dimension.label} score={dimension.score} summary={dimension.summary} />
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <GhostJobRiskCard profile={profile} />
        <div className="grid gap-6 md:grid-cols-2">
          <SignalPanel eyebrow="Positive signals" signals={profile.positiveSignals} tone="positive" />
          <SignalPanel eyebrow="Risk signals" signals={profile.riskSignals} tone="risk" />
        </div>
      </section>
    </section>
  );
}

function TrustBadge({ badge }: { badge: EvaluatedCompanyTrust["trustBadge"] }) {
  const styles: Record<EvaluatedCompanyTrust["trustBadge"], string> = {
    "Verified Company": "border-fern/30 bg-mist text-fern",
    "Partial Verification": "border-citrine/40 bg-[#fffaf0] text-[#7a5b0c]",
    "Unverified / Caution": "border-clay/30 bg-[#fff0ed] text-clay",
  };

  return (
    <div className={`rounded-lg border px-4 py-3 text-sm font-semibold ${styles[badge]}`}>
      <p>{badge}</p>
      <p className="mt-1 text-xs font-medium opacity-75">Simulated badge</p>
    </div>
  );
}

function DimensionCard({ label, score, summary }: { label: string; score: number; summary: string }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">{label}</p>
        <span className={`rounded-lg px-3 py-1 text-xs font-semibold ${scoreBadgeStyle(score)}`}>{score}</span>
      </div>
      <div className="mt-4 h-2 rounded-full bg-mist">
        <div className={`h-2 rounded-full ${barColor(score)}`} style={{ width: `${score}%` }} />
      </div>
      <p className="mt-4 text-sm leading-6 text-ink/64">{summary}</p>
    </article>
  );
}

function GhostJobRiskCard({ profile }: { profile: EvaluatedCompanyTrust }) {
  return (
    <article className={`rounded-lg border p-6 shadow-soft ${ghostRiskStyle(profile.ghostJobRisk)}`}>
      <p className="text-sm font-semibold uppercase tracking-[0.18em]">Ghost Job Risk Signal</p>
      <h3 className="mt-4 text-4xl font-semibold tracking-normal">{profile.ghostJobRisk}</h3>
      <p className="mt-4 text-sm leading-6">
        Based on mock hiring activity: {profile.jobOpenDays} days open, {profile.applicationsCount} applications,{" "}
        {profile.interviewCount} interviews, and last employer update {profile.employerLastUpdateDays} days ago.
      </p>
      <div className="mt-5 rounded-lg bg-white/70 p-4 text-sm leading-6 text-ink/68">
        High risk triggers when a job is open at least 60 days, has more than 10 applications, has zero interviews, and
        has no employer update for more than 30 days.
      </div>
    </article>
  );
}

function SignalPanel({ eyebrow, signals, tone }: { eyebrow: string; signals: string[]; tone: "positive" | "risk" }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
      <p className={`text-sm font-semibold uppercase tracking-[0.18em] ${tone === "positive" ? "text-fern" : "text-clay"}`}>
        {eyebrow}
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {signals.map((signal) => (
          <li key={signal} className="rounded-lg bg-mist p-4 text-sm leading-6 text-ink/66">
            {signal}
          </li>
        ))}
      </ul>
    </article>
  );
}

function scoreBadgeStyle(score: number) {
  if (score >= 75) return "bg-fern text-white";
  if (score >= 50) return "bg-citrine text-ink";
  return "bg-clay text-white";
}

function barColor(score: number) {
  if (score >= 75) return "bg-fern";
  if (score >= 50) return "bg-citrine";
  return "bg-clay";
}

function ghostRiskStyle(risk: GhostJobRisk) {
  if (risk === "High") return "border-clay/30 bg-[#fff0ed] text-clay";
  if (risk === "Medium") return "border-citrine/40 bg-[#fffaf0] text-ink";
  return "border-fern/30 bg-mist text-ink";
}
