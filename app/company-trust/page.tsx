"use client";

import { useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { evaluateCompanyTrust, mockTrustCompanies, type EvaluatedCompanyTrust, type GhostJobRisk } from "@/lib/company-trust";

export default function CompanyTrustPage() {
  const [selectedCompanyId, setSelectedCompanyId] = useState(mockTrustCompanies[0].id);
  const selectedCompany = mockTrustCompanies.find((company) => company.id === selectedCompanyId) ?? mockTrustCompanies[0];
  const trustProfile = useMemo(() => evaluateCompanyTrust(selectedCompany), [selectedCompany]);

  return (
    <PageShell>
      {/* Module Hero */}
      <header className="animate-fade-in grid gap-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-soft md:p-8 lg:grid-cols-[1fr_0.78fr]">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>🏢</span> Company Trust DNA Lite
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Check company trust signals before applying.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink/65">
            Compare simulated company profile, contact, JD clarity, salary transparency, response, and ghost-job risk signals. This is a demo trust layer, not official verification.
          </p>
        </div>
        <div className="rounded-xl border border-citrine/30 bg-[#fffaf0] p-5">
          <p className="flex items-center gap-2 text-sm font-bold text-clay">
            <span>⚠️</span> Simulated MVP trust layer
          </p>
          <p className="mt-3 text-sm leading-6 text-ink/65">
            This page does not connect to real SSM, EPF, SOCSO, LHDN, tax, payroll, or government APIs. Official registry integrations are roadmap features.
          </p>
        </div>
      </header>

      <section className="animate-fade-in grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Company Selector */}
        <aside className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>🔎</span> Company selector
          </p>
          <p className="mt-2 text-xs font-medium text-ink/50">Select a simulated company profile to review</p>
          <div className="mt-5 grid gap-2.5">
            {mockTrustCompanies.map((company) => {
              const isSelected = selectedCompanyId === company.id;
              const isHighRisk = company.simulatedSsmStatus.toLowerCase().includes("unverified") || company.simulatedSsmStatus.toLowerCase().includes("caution");
              return (
                <button
                  key={company.id}
                  id={`company-${company.id}`}
                  type="button"
                  onClick={() => setSelectedCompanyId(company.id)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-fern bg-mist shadow-[0_2px_12px_rgba(47,111,78,0.12)]"
                      : "border-ink/10 bg-white hover:border-fern/30 hover:bg-mist/60"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold">{company.name}</p>
                      <p className="mt-0.5 text-xs text-ink/55">{company.industry}</p>
                    </div>
                    {isSelected && (
                      <span className="flex-shrink-0 rounded-full bg-fern p-1">
                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    )}
                  </div>
                  <p className={`mt-2.5 text-xs font-bold ${isHighRisk ? "text-clay" : "text-fern"}`}>
                    {isHighRisk ? "⚠️" : "✓"} {company.simulatedSsmStatus}
                  </p>
                </button>
              );
            })}
          </div>
          <div className="mt-5 rounded-xl bg-mist px-4 py-3 text-xs font-semibold text-ink/55">
            💡 Click each company to compare trust signals
          </div>
        </aside>

        <TrustProfilePanel profile={trustProfile} />
      </section>

      {/* Disclaimer */}
      <section className="animate-fade-in rounded-xl border border-citrine/25 bg-white px-5 py-4 text-sm leading-6 text-ink/60 shadow-soft">
        <span className="mr-2 font-bold text-clay">⚠️</span>
        This is a simulated MVP trust layer. Official registry integrations are roadmap features. ProofPath surfaces trust signals, risk signals, and items students should clarify; it does not claim a company is fake, illegal, fraudulent, or officially verified.
      </section>
    </PageShell>
  );
}

function TrustProfilePanel({ profile }: { profile: EvaluatedCompanyTrust }) {
  return (
    <section className="animate-scale-in flex flex-col gap-5">
      {/* Company Overview + Score */}
      <div className="grid gap-4 lg:grid-cols-[1fr_240px]">
        <article className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
                <span>🏢</span> Selected company
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{profile.name}</h2>
              <p className="mt-2 text-sm font-semibold text-ink/55">
                {profile.industry} · {profile.location}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-ink/62">{profile.description}</p>
            </div>
            <TrustBadge badge={profile.trustBadge} />
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-2xl border border-ink/10 bg-ink p-6 text-white shadow-soft">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-citrine">
              <span>⭐</span> Trust Score
            </p>
            <p className="mt-4 text-7xl font-bold">{profile.trustScore}</p>
            <p className="mt-1 text-sm font-semibold text-white/55">/ 100</p>
          </div>
          <div className="mt-4 h-2 rounded-full bg-white/15">
            <div
              className={`h-2 rounded-full ${profile.trustScore >= 70 ? "bg-fern" : profile.trustScore >= 50 ? "bg-citrine" : "bg-clay"}`}
              style={{ width: `${profile.trustScore}%` }}
            />
          </div>
          <p className="mt-3 text-xs leading-5 text-white/55">Computed from simulated dimensions and ghost-job risk.</p>
        </article>
      </div>

      {/* Dimensions */}
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {profile.dimensions.map((dimension) => (
          <DimensionCard key={dimension.label} label={dimension.label} score={dimension.score} summary={dimension.summary} />
        ))}
      </section>

      {/* Ghost Job + Signals */}
      <section className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <GhostJobRiskCard profile={profile} />
        <div className="grid gap-5 md:grid-cols-2">
          <SignalPanel eyebrow="✅ Positive signals" signals={profile.positiveSignals} tone="positive" />
          <SignalPanel eyebrow="⚠️ Risk signals" signals={profile.riskSignals} tone="risk" />
        </div>
      </section>
    </section>
  );
}

function TrustBadge({ badge }: { badge: EvaluatedCompanyTrust["trustBadge"] }) {
  const styles: Record<EvaluatedCompanyTrust["trustBadge"], { bg: string; icon: string }> = {
    "Verified Company": { bg: "border-fern/30 bg-[#eef8ef] text-fern", icon: "✅" },
    "Partial Verification": { bg: "border-citrine/40 bg-[#fffaf0] text-[#7a5b0c]", icon: "🟡" },
    "Unverified / Caution": { bg: "border-clay/30 bg-[#fff0ed] text-clay", icon: "⚠️" },
  };
  const style = styles[badge];

  return (
    <div className={`flex-shrink-0 rounded-xl border px-4 py-3 ${style.bg}`}>
      <p className="flex items-center gap-2 font-bold">
        <span>{style.icon}</span>{badge}
      </p>
      <p className="mt-1 text-xs font-semibold opacity-65">Simulated badge · not official</p>
    </div>
  );
}

function DimensionCard({ label, score, summary }: { label: string; score: number; summary: string }) {
  return (
    <article className="card-hover rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">{label}</p>
        <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${scoreBadgeStyle(score)}`}>{score}</span>
      </div>
      <div className="mt-4 h-2 rounded-full bg-mist">
        <div className={`h-2 rounded-full progress-animate ${barColor(score)}`} style={{ width: `${score}%` }} />
      </div>
      <p className="mt-4 text-xs leading-5 text-ink/60">{summary}</p>
    </article>
  );
}

function GhostJobRiskCard({ profile }: { profile: EvaluatedCompanyTrust }) {
  return (
    <article className={`rounded-2xl border p-6 shadow-soft ${ghostRiskStyle(profile.ghostJobRisk)}`}>
      <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em]">
        <span>👻</span> Ghost Job Risk Signal
      </p>
      <h3 className="mt-4 text-4xl font-bold tracking-tight">{profile.ghostJobRisk}</h3>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-white/60 p-3">
          <p className="text-xs font-bold text-ink/50 uppercase tracking-wide">Days open</p>
          <p className="mt-1 text-xl font-bold">{profile.jobOpenDays}</p>
        </div>
        <div className="rounded-lg bg-white/60 p-3">
          <p className="text-xs font-bold text-ink/50 uppercase tracking-wide">Applications</p>
          <p className="mt-1 text-xl font-bold">{profile.applicationsCount}</p>
        </div>
        <div className="rounded-lg bg-white/60 p-3">
          <p className="text-xs font-bold text-ink/50 uppercase tracking-wide">Interviews</p>
          <p className="mt-1 text-xl font-bold">{profile.interviewCount}</p>
        </div>
        <div className="rounded-lg bg-white/60 p-3">
          <p className="text-xs font-bold text-ink/50 uppercase tracking-wide">Last update (days)</p>
          <p className="mt-1 text-xl font-bold">{profile.employerLastUpdateDays}</p>
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-white/60 p-4 text-xs leading-5 text-ink/65">
        High risk triggers when a job is open ≥60 days, has {">"}10 applications, zero interviews, and no update for {">"}30 days.
      </div>
    </article>
  );
}

function SignalPanel({ eyebrow, signals, tone }: { eyebrow: string; signals: string[]; tone: "positive" | "risk" }) {
  return (
    <article className="rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
      <p className={`text-sm font-bold uppercase tracking-[0.18em] ${tone === "positive" ? "text-fern" : "text-clay"}`}>
        {eyebrow}
      </p>
      <ul className="mt-4 flex flex-col gap-2.5">
        {signals.map((signal) => (
          <li key={signal} className={`rounded-lg p-3 text-sm leading-6 ${
            tone === "positive" ? "bg-[#eef8ef] text-ink/70" : "bg-[#fff0ed] text-ink/70"
          }`}>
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
  return "border-fern/30 bg-[#eef8ef] text-ink";
}
