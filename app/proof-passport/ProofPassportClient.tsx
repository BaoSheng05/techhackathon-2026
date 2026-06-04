"use client";

import { useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import {
  buildPassportRows,
  generateSkillFingerprint,
  loadStoredCareerDNA,
  loadStoredPassport,
  saveStoredPassport,
  skillChallenges,
  type PassportSkill,
  type SkillChallenge,
  type SkillFingerprintResult,
} from "@/lib/proof-passport";

type SubmissionDrafts = Record<string, string>;

const demoChallengeAnswers: SubmissionDrafts = {
  "python-data-cleaning":
    "I would profile missing values, remove duplicates, standardize date formats, validate categories against allowed values, and create a short quality report before analysis.",
  "sql-insight":
    "I would group applications by source, count applications and interviews, calculate interview conversion rate, order by the rate, and explain which source produces the strongest qualified leads.",
  "frontend-ui-debugging":
    "I would inspect the card width, long text, grid columns, and fixed sizes on mobile, then add responsive constraints, wrapping, and min-width fixes before retesting small viewports.",
  "backend-api-design":
    "I would create a POST /proof-items endpoint with skillId, evidenceType, title, url, summary, and submittedAt fields, then validate required fields and return clear 400 errors.",
  "project-explanation":
    "Problem: students could not compare internship risks quickly. Action: I built a dashboard module that summarizes trust and proof signals. Result: users can decide the next action faster.",
};

export function ProofPassportClient() {
  const [fingerprints, setFingerprints] = useState<SkillFingerprintResult[]>([]);
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [careerProfile, setCareerProfile] = useState<ReturnType<typeof loadStoredCareerDNA>>(null);
  const [drafts, setDrafts] = useState<SubmissionDrafts>({});
  const [latestFingerprint, setLatestFingerprint] = useState<SkillFingerprintResult | null>(null);
  const [justSubmitted, setJustSubmitted] = useState<string | null>(null);

  useEffect(() => {
    setCareerProfile(loadStoredCareerDNA());
    setFingerprints(loadStoredPassport().fingerprints);
    setProfileLoaded(true);
  }, []);

  const passportRows = useMemo(
    () => buildPassportRows(careerProfile, fingerprints),
    [careerProfile, fingerprints],
  );

  const decayWarnings = passportRows.filter((row) => row.freshness === "Fading" || row.freshness === "Stale");
  const provenCount = passportRows.filter((row) => ["Proven", "Strongly Proven"].includes(row.status)).length;
  const claimedCount = passportRows.filter((row) => row.claimed).length;
  const missingCount = passportRows.filter((row) => row.status === "Missing").length;

  function submitChallenge(challenge: SkillChallenge) {
    const submittedText = drafts[challenge.id]?.trim();
    if (!submittedText) return;

    const fingerprint = generateSkillFingerprint(challenge, submittedText);
    const nextFingerprints = [fingerprint, ...fingerprints.filter((item) => item.challengeId !== challenge.id)];

    setFingerprints(nextFingerprints);
    saveStoredPassport({ fingerprints: nextFingerprints });
    setLatestFingerprint(fingerprint);
    setJustSubmitted(challenge.id);
    setDrafts((current) => ({ ...current, [challenge.id]: "" }));

    setTimeout(() => {
      document.getElementById("fingerprint-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  function resetPassport() {
    setCareerProfile(null);
    setFingerprints([]);
    saveStoredPassport({ fingerprints: [] });
    setLatestFingerprint(null);
    setDrafts({});
    setJustSubmitted(null);
  }

  function fillDemoAnswer(challenge: SkillChallenge) {
    setDrafts((current) => ({
      ...current,
      [challenge.id]: demoChallengeAnswers[challenge.id] ?? `Demo proof summary for ${challenge.title}.`,
    }));
  }

  return (
    <PageShell>
      {/* Header */}
      <header className="animate-fade-in grid gap-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-soft md:p-8 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>🪪</span> Proof Passport
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Turn claimed skills into proof.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink/65">
            Track whether each skill is claimed, partially proven, proven, strongly proven, fading, stale, or missing.
            Challenge submissions generate deterministic mock Skill Fingerprints for the MVP.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          <SummaryCard label="Claimed skills" value={claimedCount.toString()} icon="📋" accent="ink" />
          <SummaryCard label="Proven skills" value={provenCount.toString()} icon="✅" accent="fern" />
          <SummaryCard label="Missing skills" value={missingCount.toString()} icon="❌" accent={missingCount > 0 ? "clay" : "ink"} />
        </div>
      </header>

      {/* Passport Table */}
      <section className="animate-fade-in rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
              <span>📊</span> Proof Passport Table
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight">Skill proof status</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="text-xs font-semibold text-ink/50">
              {profileLoaded && careerProfile ? "✅ Using your saved onboarding data" : "ℹ️ Using simulated demo data"}
            </p>
            <button
              id="reset-passport-btn"
              type="button"
              onClick={resetPassport}
              className="rounded-xl border border-fern/25 bg-white px-4 py-2 text-sm font-bold text-fern transition hover:border-fern/50 hover:bg-fern/5"
            >
              Reset passport
            </button>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[860px] border-separate border-spacing-y-2 text-left">
            <thead>
              <tr className="text-xs font-bold uppercase tracking-[0.14em] text-ink/40">
                <th className="px-4 pb-2">Skill</th>
                <th className="px-4 pb-2">Status</th>
                <th className="px-4 pb-2">Evidence</th>
                <th className="px-4 pb-2">Level</th>
                <th className="px-4 pb-2">Freshness</th>
                <th className="px-4 pb-2">Last Updated</th>
                <th className="px-4 pb-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {passportRows.map((row) => (
                <PassportRow key={row.skill} row={row} />
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Skill Decay Clock */}
      <section className="animate-fade-in rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-clay">
              <span>⏰</span> Skill Decay Clock
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight">Refresh fading proof before it weakens.</h2>
          </div>
          <span className={`rounded-xl px-3 py-2 text-sm font-bold ${
            decayWarnings.length > 0 ? "bg-clay/10 text-clay" : "bg-fern/10 text-fern"
          }`}>
            {decayWarnings.length === 0 ? "✓ All fresh" : `⚠️ ${decayWarnings.length} warning${decayWarnings.length !== 1 ? "s" : ""}`}
          </span>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {decayWarnings.length > 0 ? (
            decayWarnings.map((row) => (
              <article key={row.skill} className="rounded-xl border border-citrine/30 bg-[#fffaf0] p-5">
                <p className="text-sm font-bold text-clay">⏰ {row.freshness} proof</p>
                <h3 className="mt-2 text-lg font-bold">Your {row.skill} proof is {row.freshness.toLowerCase()}.</h3>
                <p className="mt-2 text-sm leading-6 text-ink/60">
                  Complete a Micro-Proof Challenge to refresh it and improve your Proof Passport signal.
                </p>
              </article>
            ))
          ) : (
            <article className="rounded-xl border border-fern/20 bg-[#eef8ef] p-5 md:col-span-2 xl:col-span-3">
              <p className="text-sm font-bold text-fern">✅ No stale or fading proof detected.</p>
              <p className="mt-2 text-sm leading-6 text-ink/60">Keep adding fresh proof as you complete projects and coursework.</p>
            </article>
          )}
        </div>
      </section>

      {/* Challenges + Fingerprint */}
      <section className="animate-fade-in grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>🧪</span> Skill Proof-of-Work Challenges
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight">Submit a micro-proof</h2>
          <div className="mt-6 grid gap-5">
            {skillChallenges.map((challenge) => {
              const draft = drafts[challenge.id] ?? "";
              const existing = fingerprints.find((f) => f.challengeId === challenge.id);
              const wasJustSubmitted = justSubmitted === challenge.id;

              return (
                <article key={challenge.id} className={`rounded-xl border p-5 transition-all ${
                  wasJustSubmitted ? "border-fern/40 bg-[#eef8ef]" : "border-ink/10 bg-mist"
                }`}>
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-xl font-bold">{challenge.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-ink/62">{challenge.taskDescription}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 md:justify-end">
                      <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-fern shadow-sm">{challenge.targetSkill}</span>
                      <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-ink/55 shadow-sm">{challenge.estimatedTime}</span>
                      {existing && (
                        <span className="rounded-lg bg-fern px-3 py-1.5 text-xs font-bold text-white">
                          ✓ Score: {existing.score}/100
                        </span>
                      )}
                    </div>
                  </div>
                  <textarea
                    value={draft}
                    onChange={(event) => setDrafts((current) => ({ ...current, [challenge.id]: event.target.value }))}
                    placeholder="Write your answer or paste a short proof summary..."
                    className="mt-4 min-h-28 w-full rounded-xl border border-ink/10 bg-white p-4 text-sm leading-6 outline-none transition placeholder:text-ink/30 focus:border-fern focus:shadow-[0_0_0_3px_rgba(47,111,78,0.08)]"
                  />
                  {draft && (
                    <p className="mt-1 text-xs font-semibold text-ink/40">
                      {draft.trim().split(/\s+/).length} words
                    </p>
                  )}
                  <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
                    <button
                      id={`demo-answer-${challenge.id}`}
                      type="button"
                      onClick={() => fillDemoAnswer(challenge)}
                      className="rounded-xl border border-fern/25 bg-white px-5 py-2.5 text-sm font-bold text-fern transition hover:border-fern/50 hover:bg-fern/5"
                    >
                      Use demo answer
                    </button>
                    <button
                      id={`submit-challenge-${challenge.id}`}
                      type="button"
                      onClick={() => submitChallenge(challenge)}
                      disabled={draft.trim().length === 0}
                      className={`rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-all ${
                        draft.trim().length > 0
                          ? "bg-fern shadow-[0_4px_14px_rgba(47,111,78,0.25)] hover:bg-[#285f42] hover:-translate-y-0.5"
                          : "cursor-not-allowed bg-ink/20"
                      }`}
                    >
                      Submit Challenge →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <aside id="fingerprint-panel" className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>🔬</span> Skill Fingerprint
          </p>
          {latestFingerprint ? (
            <FingerprintCard fingerprint={latestFingerprint} />
          ) : (
            <div className="mt-5 flex flex-col items-center gap-3 rounded-xl border border-dashed border-ink/20 bg-mist p-8 text-center">
              <span className="text-4xl">🔬</span>
              <h2 className="text-xl font-bold">No challenge submitted yet.</h2>
              <p className="text-sm leading-6 text-ink/60">
                Submit any micro-proof challenge to generate a deterministic mock Skill Fingerprint and update the Proof Passport table.
              </p>
            </div>
          )}

          {fingerprints.length > 0 ? (
            <div className="mt-6">
              <h3 className="text-sm font-bold">Recent fingerprints ({fingerprints.length})</h3>
              <div className="mt-3 flex flex-col gap-2.5">
                {fingerprints.slice(0, 4).map((fingerprint) => (
                  <button
                    key={fingerprint.id}
                    type="button"
                    onClick={() => setLatestFingerprint(fingerprint)}
                    className={`rounded-xl border p-4 text-left transition-all hover:border-fern/40 ${
                      latestFingerprint?.id === fingerprint.id ? "border-fern/30 bg-[#eef8ef]" : "border-ink/10 bg-mist"
                    }`}
                  >
                    <p className="text-sm font-bold">{fingerprint.title}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-xs font-semibold text-fern">{fingerprint.targetSkill}</span>
                      <span className="text-xs text-ink/45">·</span>
                      <span className={`text-xs font-bold ${fingerprint.score >= 70 ? "text-fern" : fingerprint.score >= 50 ? "text-[#7a5b0c]" : "text-clay"}`}>
                        {fingerprint.score}/100
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </aside>
      </section>

      {/* Disclaimer */}
      <section className="animate-fade-in rounded-xl border border-citrine/25 bg-white px-5 py-4 text-sm leading-6 text-ink/60 shadow-soft">
        <span className="mr-2 font-bold text-clay">⚠️</span>
        Challenge scoring is deterministic mock logic for the MVP. ProofPath does not call AI here and does not claim real university, employer, government, payroll, tax, SSM, EPF, SOCSO, or LHDN verification.
      </section>
    </PageShell>
  );
}

function PassportRow({ row }: { row: PassportSkill }) {
  return (
    <tr className="rounded-xl bg-mist transition hover:bg-fern/5">
      <td className="rounded-l-xl px-4 py-3.5 font-bold">{row.skill}</td>
      <td className="px-4 py-3.5">
        <StatusBadge status={row.status} />
      </td>
      <td className="px-4 py-3.5 text-sm text-ink/65">{row.evidence}</td>
      <td className="px-4 py-3.5 text-sm font-semibold text-ink/65">{row.level}</td>
      <td className="px-4 py-3.5">
        <FreshnessBadge freshness={row.freshness} />
      </td>
      <td className="px-4 py-3.5 text-sm text-ink/50">{formatDate(row.lastUpdated)}</td>
      <td className="rounded-r-xl px-4 py-3.5 text-sm font-bold text-fern">{getAction(row)}</td>
    </tr>
  );
}

function SummaryCard({ label, value, icon, accent }: { label: string; value: string; icon: string; accent: "fern" | "clay" | "ink" }) {
  const accentColors = { fern: "text-fern", clay: "text-clay", ink: "text-ink" };
  return (
    <article className="rounded-xl border border-ink/10 bg-mist p-4">
      <div className="flex items-center gap-2">
        <span className="text-lg">{icon}</span>
        <p className={`text-3xl font-bold ${accentColors[accent]}`}>{value}</p>
      </div>
      <p className="mt-1.5 text-xs font-bold text-ink/50">{label}</p>
    </article>
  );
}

function StatusBadge({ status }: { status: PassportSkill["status"] }) {
  const styleMap: Record<PassportSkill["status"], string> = {
    Missing: "bg-white text-ink/45",
    Claimed: "bg-white text-clay border border-clay/20",
    "Partially Proven": "bg-citrine/20 text-[#805f10]",
    Proven: "bg-fern/10 text-fern",
    "Strongly Proven": "bg-fern text-white",
  };

  return <span className={`rounded-lg px-3 py-1.5 text-xs font-bold ${styleMap[status]}`}>{status}</span>;
}

function FreshnessBadge({ freshness }: { freshness: PassportSkill["freshness"] }) {
  const styleMap: Record<PassportSkill["freshness"], string> = {
    Fresh: "bg-fern text-white",
    Active: "bg-citrine text-ink",
    Fading: "bg-[#fff1d6] text-clay border border-citrine/30",
    Stale: "bg-clay text-white",
    Unproven: "bg-white text-ink/45",
  };

  return <span className={`rounded-lg px-3 py-1.5 text-xs font-bold ${styleMap[freshness]}`}>{freshness}</span>;
}

function FingerprintCard({ fingerprint }: { fingerprint: SkillFingerprintResult }) {
  return (
    <div className="animate-scale-in mt-5 rounded-xl border border-fern/20 bg-[#eef8ef] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight">{fingerprint.title}</h2>
          <p className="mt-1 text-sm font-bold text-fern">{fingerprint.targetSkill}</p>
        </div>
        <div className="rounded-xl bg-ink px-4 py-3 text-center text-white">
          <p className="text-3xl font-bold">{fingerprint.score}</p>
          <p className="text-xs text-white/55">/100</p>
        </div>
      </div>

      {/* Score bar */}
      <div className="mt-4 h-2 rounded-full bg-white">
        <div
          className={`h-2 rounded-full progress-animate ${fingerprint.score >= 70 ? "bg-fern" : fingerprint.score >= 50 ? "bg-citrine" : "bg-clay"}`}
          style={{ width: `${fingerprint.score}%` }}
        />
      </div>

      <div className="mt-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">Demonstrated</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {fingerprint.demonstratedStrengths.map((strength) => (
            <span key={strength} className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-ink shadow-sm">
              {strength}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-4 grid gap-2.5">
        <div className="rounded-lg bg-white p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-ink/40">Weakness</p>
          <p className="mt-1.5 text-sm leading-5 text-ink/65">{fingerprint.weakness}</p>
        </div>
        <div className="rounded-lg bg-white p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-ink/40">Level</p>
          <p className="mt-1.5 text-sm leading-5 text-ink/65">{fingerprint.level}</p>
        </div>
        <div className="rounded-lg bg-white p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-ink/40">Added to Proof Passport</p>
          <p className="mt-1.5 text-sm leading-5 text-ink/65">{formatDate(fingerprint.submittedAt)}</p>
        </div>
      </div>
    </div>
  );
}

function formatDate(date: string | null) {
  if (!date) return "No proof yet";
  return new Intl.DateTimeFormat("en", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(date));
}

function getAction(row: PassportSkill) {
  if (row.status === "Missing") return "→ Declare skill";
  if (row.freshness === "Stale" || row.freshness === "Fading") return "→ Refresh proof";
  if (row.status === "Claimed") return "→ Add evidence";
  if (row.status === "Partially Proven") return "→ Strengthen";
  return "✓ Keep active";
}
