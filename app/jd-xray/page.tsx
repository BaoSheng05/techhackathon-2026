"use client";

import { useState } from "react";
import { ModuleHero } from "@/components/ModuleHero";
import { PageShell } from "@/components/PageShell";
import type { JDXRayResult, PatternMatch, PositiveSignal, Recommendation, RiskSignal, RoleOverloadSignal } from "@/types/jd";

const riskyExampleJD = `Urgent hiring for internship. No experience needed. High income opportunity with limited slots.

You will work in a fast-paced environment and wear many hats. The intern will assist in various tasks including coding, design, marketing, sales, admin, data reporting, and any other tasks assigned.

Must be available anytime, including weekend support and overtime when needed. Flexible hours and work under pressure are expected. Communication is WhatsApp only. Overseas travel may be discussed and passport details may be requested. Accommodation provided.

You will assist in data-driven decision making and handle multiple responsibilities. Stipend, supervisor, training plan, expected output, and KPI will be shared later.`;

export default function JDXRayPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<JDXRayResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  async function scanJD(description = jobDescription) {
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
    } catch {
      setError("The scanner could not run. Please try again.");
      setResult(null);
    } finally {
      setIsScanning(false);
    }
  }

  function useRiskyExample() {
    setJobDescription(riskyExampleJD);
    void scanJD(riskyExampleJD);
  }

  return (
    <PageShell>
      <ModuleHero
        eyebrow="JD X-Ray Scanner"
        title="Translate internship descriptions before you apply."
        description="Paste a job description to scan clarity, salary transparency, mentor signals, role overload, possible red flags, and practical questions to ask the employer."
        noteTitle="Careful language"
        note="This scanner surfaces risk signals and items students should clarify. It does not make legal, fraud, or company legitimacy claims."
      />

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Input</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-normal">Paste job description</h2>
              </div>
              <button
                type="button"
                onClick={useRiskyExample}
                className="rounded-lg border border-clay/30 bg-[#fff7ef] px-4 py-2 text-sm font-semibold text-clay"
              >
                Use Example Risky JD
              </button>
            </div>

            <textarea
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
              placeholder="Paste the internship or job description here..."
              className="mt-5 min-h-[360px] w-full rounded-lg border border-ink/10 bg-mist p-4 text-sm leading-6 outline-none transition placeholder:text-ink/36 focus:border-fern"
            />

            {error ? <p className="mt-3 rounded-lg bg-[#fff0ed] p-3 text-sm font-semibold text-clay">{error}</p> : null}

            <button
              type="button"
              onClick={() => scanJD()}
              disabled={isScanning}
              className="mt-4 w-full rounded-lg bg-fern px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285f42] disabled:cursor-not-allowed disabled:bg-ink/25"
            >
              {isScanning ? "Scanning..." : "Scan JD"}
            </button>
          </div>

          <ResultPanel result={result} />
        </section>
    </PageShell>
  );
}

function ResultPanel({ result }: { result: JDXRayResult | null }) {
  if (!result) {
    return (
      <section className="rounded-lg border border-dashed border-ink/20 bg-white p-6 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Result</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-normal">Scan output will appear here.</h2>
        <p className="mt-4 text-sm leading-6 text-ink/64">
          The scanner returns structured scores, risk signals, reality translations, employer questions, and a
          recommendation.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {["Overall Safety Score", "JD Clarity Score", "Questions to ask employer", "Recommendation"].map((item) => (
            <span key={item} className="rounded-lg bg-mist px-4 py-3 text-sm font-semibold text-ink/62">
              {item}
            </span>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-5">
      <div className={`rounded-lg border p-6 shadow-soft ${recommendationStyle(result.recommendation)}`}>
        <p className="text-sm font-semibold uppercase tracking-[0.18em]">Recommendation</p>
        <div className="mt-4 grid gap-4 md:grid-cols-[auto_1fr] md:items-center">
          <div className="rounded-lg bg-white/75 p-5 text-center">
            <p className="text-5xl font-semibold">{result.overallSafetyScore}</p>
            <p className="mt-1 text-sm font-semibold">Safety Score</p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold tracking-normal">{result.recommendation}</h2>
            <p className="mt-3 text-sm leading-6">{result.recommendationReason}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ScoreCard label="Overall Safety Score" value={result.overallSafetyScore} detail="Higher means fewer rule-based risk signals." />
        <ScoreCard label="JD Clarity Score" value={result.jdClarityScore} detail="Measures specificity of scope, salary, mentor, and KPI language." />
        <PositiveSignalCard label="Salary Transparency Signal" signal={result.salaryTransparencySignal} />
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
        />
        <ListPanel
          eyebrow="Questions"
          title="Questions to ask employer"
          empty="No follow-up questions generated."
          items={result.questionsToAskEmployer}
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
      />
    </section>
  );
}

function ScoreCard({ label, value, detail }: { label: string; value: number; detail: string }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">{label}</p>
      <p className="mt-3 text-4xl font-semibold">{value}</p>
      <p className="mt-2 text-sm leading-6 text-ink/62">{detail}</p>
    </article>
  );
}

function PositiveSignalCard({ label, signal }: { label: string; signal: PositiveSignal }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="text-3xl font-semibold">{signal.score}</p>
        <span className="rounded-lg bg-mist px-3 py-2 text-xs font-semibold text-fern">{signal.level}</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/62">{signal.summary}</p>
      <PatternPills matches={signal.matchedPatterns} />
    </article>
  );
}

function RiskSignalCard({ label, signal }: { label: string; signal: RiskSignal | RoleOverloadSignal }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="text-3xl font-semibold">{signal.score}</p>
        <span className={`rounded-lg px-3 py-2 text-xs font-semibold ${riskBadgeStyle(signal.level)}`}>{signal.level}</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/62">{signal.summary}</p>
      <PatternPills matches={signal.matchedPatterns} />
    </article>
  );
}

function PatternPills({ matches }: { matches: PatternMatch[] }) {
  if (matches.length === 0) {
    return <p className="mt-3 text-xs font-semibold text-ink/42">No matched pattern.</p>;
  }

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {matches.map((match) => (
        <span key={match.phrase} className="rounded-lg bg-mist px-3 py-2 text-xs font-semibold text-ink/66">
          {match.phrase}
        </span>
      ))}
    </div>
  );
}

function ListPanel({ eyebrow, title, empty, items }: { eyebrow: string; title: string; empty: string; items: string[] }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">{eyebrow}</p>
      <h3 className="mt-3 text-2xl font-semibold tracking-normal">{title}</h3>
      {items.length > 0 ? (
        <ul className="mt-4 flex flex-col gap-3">
          {items.map((item) => (
            <li key={item} className="rounded-lg bg-mist p-4 text-sm leading-6 text-ink/68">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-lg bg-mist p-4 text-sm leading-6 text-ink/58">{empty}</p>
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
