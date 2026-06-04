"use client";

import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import type { JDXRayResult, PatternMatch, PositiveSignal, Recommendation, RiskSignal, RoleOverloadSignal } from "@/types/jd";

const riskyExampleJD = `Urgent hiring for internship. No experience needed. High income opportunity with limited slots.

You will work in a fast-paced environment and wear many hats. The intern will assist in various tasks including coding, design, marketing, sales, admin, data reporting, and any other tasks assigned.

Must be available anytime, including weekend support and overtime when needed. Flexible hours and work under pressure are expected. Communication is WhatsApp only. Overseas travel may be discussed and passport details may be requested. Accommodation provided.

You will assist in data-driven decision making and handle multiple responsibilities. Stipend, supervisor, training plan, expected output, and KPI will be shared later.`;

const goodExampleJD = `Software Engineering Intern – FinTech Startup

We are looking for a motivated Software Engineering Intern to join our backend team for a 3-month internship.

Responsibilities:
- Develop and maintain REST APIs using Node.js and TypeScript
- Write unit tests and participate in code reviews
- Collaborate with senior engineers in sprint planning

What you will learn:
- Production-grade API development with mentorship from senior engineers
- Agile development workflows with daily standups
- Real-world deployment using AWS and Docker

Compensation: RM 1,200/month stipend + transportation allowance
Working hours: Monday–Friday, 9am–6pm (hybrid)
Supervisor: Engineering Lead with 10+ years experience
KPIs: 2 features delivered per sprint, 80% test coverage on new code`;

export default function JDXRayPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<JDXRayResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [activeExample, setActiveExample] = useState<"risky" | "good" | null>(null);
  const canScan = jobDescription.trim().length > 0;

  async function scanJD(description = jobDescription) {
    if (!description.trim()) {
      setResult(null);
      setError("Paste a job description or use an example JD before scanning.");
      return;
    }

    setError(null);
    setIsScanning(true);

    try {
      const response = await fetch("/api/jd-xray", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription: description }),
      });
      const data = (await response.json()) as JDXRayResult | { error: string };

      if (!response.ok) {
        setResult(null);
        setError("error" in data ? data.error : "Unable to scan this job description.");
        return;
      }

      setResult(data as JDXRayResult);
      setTimeout(() => {
        document.getElementById("jd-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch {
      setError("The scanner could not run. Please try again.");
      setResult(null);
    } finally {
      setIsScanning(false);
    }
  }

  function useRiskyExample() {
    setJobDescription(riskyExampleJD);
    setActiveExample("risky");
    void scanJD(riskyExampleJD);
  }

  function useGoodExample() {
    setJobDescription(goodExampleJD);
    setActiveExample("good");
    void scanJD(goodExampleJD);
  }

  function clearInput() {
    setJobDescription("");
    setResult(null);
    setError(null);
    setActiveExample(null);
  }

  return (
    <PageShell>
      {/* Module Hero */}
      <header className="animate-fade-in grid gap-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-soft md:p-8 lg:grid-cols-[1fr_0.78fr]">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>🔍</span> JD X-Ray Scanner
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Translate internship descriptions before you apply.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink/65">
            Paste a job description to scan clarity, salary transparency, mentor signals, role overload, possible red flags, and practical questions to ask the employer.
          </p>
        </div>
        <div className="rounded-xl border border-citrine/30 bg-[#fffaf0] p-5">
          <p className="flex items-center gap-2 text-sm font-bold text-clay">
            <span>⚠️</span> Careful language
          </p>
          <p className="mt-3 text-sm leading-6 text-ink/65">
            This scanner surfaces risk signals and items students should clarify. It does not make legal, fraud, or company legitimacy claims.
          </p>
        </div>
      </header>

      <section className="animate-fade-in grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Input Panel */}
        <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
                <span>📋</span> Input
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight">Paste job description</h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={useGoodExample}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  activeExample === "good"
                    ? "border-fern bg-fern text-white"
                    : "border-fern/30 bg-[#eef8ef] text-fern hover:bg-fern/10"
                }`}
              >
                ✅ Good JD
              </button>
              <button
                type="button"
                onClick={useRiskyExample}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  activeExample === "risky"
                    ? "border-clay bg-clay text-white"
                    : "border-clay/30 bg-[#fff7ef] text-clay hover:bg-clay/5"
                }`}
              >
                ⚠️ Risky JD
              </button>
            </div>
          </div>

          <div className="relative mt-5">
            <textarea
              id="jd-textarea"
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
              placeholder="Paste the internship or job description here...&#10;&#10;Tip: Try the 'Good JD' or 'Risky JD' examples to see how the scanner works."
              className="min-h-[360px] w-full rounded-xl border border-ink/10 bg-mist p-4 text-sm leading-6 outline-none transition placeholder:text-ink/35 focus:border-fern focus:bg-white focus:shadow-[0_0_0_3px_rgba(47,111,78,0.08)]"
            />
            {jobDescription && (
              <button
                type="button"
                onClick={clearInput}
                className="absolute right-3 top-3 rounded-lg bg-white px-2 py-1 text-xs font-semibold text-ink/50 shadow-sm transition hover:text-clay"
              >
                Clear ✕
              </button>
            )}
          </div>

          {jobDescription && (
            <p className="mt-2 text-xs font-semibold text-ink/40">
              {jobDescription.trim().split(/\s+/).length} words
            </p>
          )}

          {error ? (
            <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#fff0ed] p-3">
              <span>⚠️</span>
              <p className="text-sm font-semibold text-clay">{error}</p>
            </div>
          ) : null}

          <button
            id="scan-jd-btn"
            type="button"
            onClick={() => scanJD()}
            disabled={isScanning || !canScan}
            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white transition-all ${
              !isScanning && canScan
                ? "bg-fern shadow-[0_4px_16px_rgba(47,111,78,0.25)] hover:bg-[#285f42] hover:-translate-y-0.5"
                : "cursor-not-allowed bg-ink/20"
            }`}
          >
            {isScanning ? (
              <>
                <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Scanning JD...
              </>
            ) : (
              <>🔍 Scan JD</>
            )}
          </button>
        </div>

        <div id="jd-result">
          <ResultPanel result={result} isScanning={isScanning} />
        </div>
      </section>
    </PageShell>
  );
}

function ResultPanel({ result, isScanning }: { result: JDXRayResult | null; isScanning: boolean }) {
  if (isScanning) {
    return (
      <section className="flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
        <div className="skeleton h-8 w-48 rounded-lg" />
        <div className="skeleton h-24 rounded-xl" />
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton h-20 rounded-xl" />
          ))}
        </div>
      </section>
    );
  }

  if (!result) {
    return (
      <section className="rounded-2xl border border-dashed border-ink/20 bg-white p-6 shadow-soft">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
          <span>📊</span> Result
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight">Scan output will appear here.</h2>
        <p className="mt-4 text-sm leading-6 text-ink/60">
          The scanner returns structured scores, risk signals, reality translations, employer questions, and a recommendation.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {["Overall Safety Score", "JD Clarity Score", "Questions to ask employer", "Recommendation"].map((item) => (
            <div key={item} className="flex items-center gap-2 rounded-xl bg-mist px-4 py-3">
              <div className="h-2 w-2 rounded-full bg-ink/20" />
              <span className="text-sm font-semibold text-ink/55">{item}</span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="animate-scale-in flex flex-col gap-5">
      <div className={`rounded-2xl border p-6 shadow-soft ${recommendationStyle(result.recommendation)}`}>
        <p className="text-sm font-bold uppercase tracking-[0.18em]">Recommendation</p>
        <div className="mt-4 grid gap-4 md:grid-cols-[auto_1fr] md:items-center">
          <div className="rounded-xl bg-white/75 p-5 text-center">
            <p className="text-5xl font-bold">{result.overallSafetyScore}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-wide">Safety Score</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{result.recommendation}</h2>
            <p className="mt-3 text-sm leading-6">{result.recommendationReason}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <ScoreCard label="Overall Safety Score" value={result.overallSafetyScore} detail="Higher means fewer rule-based risk signals." />
        <ScoreCard label="JD Clarity Score" value={result.jdClarityScore} detail="Measures specificity of scope, salary, mentor, and KPI language." />
        <PositiveSignalCard label="Salary Transparency" signal={result.salaryTransparencySignal} />
        <PositiveSignalCard label="Mentor Signal" signal={result.mentorSignal} />
        <PositiveSignalCard label="KPI Clarity" signal={result.kpiClarity} />
        <RiskSignalCard label="Role Overload Risk" signal={result.roleOverloadRisk} />
        <RiskSignalCard label="Scam-like Signal" signal={result.scamLikeSignal} />
        <RiskSignalCard label="Exploitation Risk" signal={result.exploitationRisk} />
        <PositiveSignalCard label="Learning Value" signal={result.learningValue} />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ListPanel
          eyebrow="Reality Translation"
          title="What the JD may mean in practice"
          empty="No common reality translation pattern was detected."
          items={result.realityTranslation.map((translation) => `${translation.phrase}: ${translation.translation}`)}
          icon="🔄"
        />
        <ListPanel
          eyebrow="Questions to ask"
          title="Questions to ask employer"
          empty="No follow-up questions generated."
          items={result.questionsToAskEmployer}
          icon="❓"
        />
      </div>

      <ListPanel
        eyebrow="Vague or Risk Signals"
        title="Matched phrases"
        empty="No listed vague phrases were detected."
        items={[
          ...formatMatches(result.vagueSignals, "Vague"),
          ...formatMatches(result.scamLikeSignal.matchedPatterns, "Possible red flag"),
          ...formatMatches(result.exploitationRisk.matchedPatterns, "Exploitation risk signal"),
        ]}
        icon="🚩"
      />
    </section>
  );
}

function ScoreCard({ label, value, detail }: { label: string; value: number; detail: string }) {
  const color = value >= 70 ? "text-fern" : value >= 50 ? "text-[#7a5b0c]" : "text-clay";
  return (
    <article className="rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">{label}</p>
      <p className={`mt-3 text-4xl font-bold ${color}`}>{value}</p>
      <div className="mt-3 h-1.5 rounded-full bg-mist">
        <div
          className={`h-full rounded-full ${value >= 70 ? "bg-fern" : value >= 50 ? "bg-citrine" : "bg-clay"}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/58">{detail}</p>
    </article>
  );
}

function PositiveSignalCard({ label, signal }: { label: string; signal: PositiveSignal }) {
  return (
    <article className="rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="text-3xl font-bold">{signal.score}</p>
        <span className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${
          signal.level === "Strong" ? "bg-fern/10 text-fern" : signal.level === "Moderate" ? "bg-citrine/20 text-[#7a5b0c]" : "bg-mist text-ink/55"
        }`}>{signal.level}</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/58">{signal.summary}</p>
      <PatternPills matches={signal.matchedPatterns} />
    </article>
  );
}

function RiskSignalCard({ label, signal }: { label: string; signal: RiskSignal | RoleOverloadSignal }) {
  return (
    <article className="rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="text-3xl font-bold">{signal.score}</p>
        <span className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${riskBadgeStyle(signal.level)}`}>{signal.level}</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/58">{signal.summary}</p>
      <PatternPills matches={signal.matchedPatterns} />
    </article>
  );
}

function PatternPills({ matches }: { matches: PatternMatch[] }) {
  if (matches.length === 0) {
    return <p className="mt-3 text-xs font-semibold text-ink/40">No matched pattern.</p>;
  }

  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {matches.map((match) => (
        <span key={match.phrase} className="rounded-lg bg-mist px-2.5 py-1 text-xs font-semibold text-ink/60">
          {match.phrase}
        </span>
      ))}
    </div>
  );
}

function ListPanel({ eyebrow, title, empty, items, icon }: { eyebrow: string; title: string; empty: string; items: string[]; icon: string }) {
  return (
    <article className="rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
      <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
        <span>{icon}</span>{eyebrow}
      </p>
      <h3 className="mt-3 text-xl font-bold tracking-tight">{title}</h3>
      {items.length > 0 ? (
        <ul className="mt-4 flex flex-col gap-2">
          {items.map((item) => (
            <li key={item} className="rounded-lg bg-mist px-4 py-3 text-sm leading-6 text-ink/65">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-lg bg-mist px-4 py-3 text-sm leading-6 text-ink/55">{empty}</p>
      )}
    </article>
  );
}

function formatMatches(matches: PatternMatch[], label: string) {
  return matches.map((match) => `${label}: "${match.phrase}" detected ${match.count} time${match.count === 1 ? "" : "s"}.`);
}

function recommendationStyle(recommendation: Recommendation) {
  if (recommendation === "Avoid") return "border-clay/30 bg-[#fff0ed] text-clay";
  if (recommendation === "Clarify First") return "border-citrine/40 bg-[#fffaf0] text-ink";
  return "border-fern/30 bg-mist text-ink";
}

function riskBadgeStyle(level: RiskSignal["level"]) {
  if (level === "High") return "bg-clay text-white";
  if (level === "Medium") return "bg-citrine text-ink";
  return "bg-mist text-fern";
}
