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

export function ProofPassportClient() {
  const [fingerprints, setFingerprints] = useState<SkillFingerprintResult[]>([]);
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [careerProfile, setCareerProfile] = useState<ReturnType<typeof loadStoredCareerDNA>>(null);
  const [drafts, setDrafts] = useState<SubmissionDrafts>({});
  const [latestFingerprint, setLatestFingerprint] = useState<SkillFingerprintResult | null>(null);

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
    setDrafts((current) => ({ ...current, [challenge.id]: "" }));
  }

  function useDemoData() {
    setCareerProfile(null);
    setFingerprints([]);
    saveStoredPassport({ fingerprints: [] });
    setLatestFingerprint(null);
    setDrafts({});
  }

  return (
    <PageShell>
      <header className="grid gap-6 rounded-lg border border-ink/10 bg-white p-6 shadow-soft md:p-8 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Proof Passport</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-normal md:text-6xl">Turn claimed skills into proof.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink/68">
            Track whether each skill is claimed, partially proven, proven, strongly proven, fading, stale, or missing.
            Challenge submissions generate deterministic mock Skill Fingerprints for the MVP.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          <SummaryCard label="Claimed skills" value={claimedCount.toString()} />
          <SummaryCard label="Proven skills" value={provenCount.toString()} />
          <SummaryCard label="Missing skills" value={missingCount.toString()} />
        </div>
      </header>

        <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Proof Passport Table</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-normal">Skill proof status</h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <p className="text-sm text-ink/58">
                {profileLoaded && careerProfile ? "Using your saved onboarding data." : "Using simulated demo data until onboarding is completed."}
              </p>
              <button
                type="button"
                onClick={useDemoData}
                className="rounded-lg border border-fern/25 bg-white px-4 py-2 text-sm font-semibold text-fern transition hover:border-fern/50 hover:bg-fern/5"
              >
                Use demo data
              </button>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[980px] border-separate border-spacing-y-3 text-left">
              <thead>
                <tr className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">
                  <th className="px-4">Skill</th>
                  <th className="px-4">Status</th>
                  <th className="px-4">Evidence</th>
                  <th className="px-4">Level</th>
                  <th className="px-4">Freshness</th>
                  <th className="px-4">Last Updated</th>
                  <th className="px-4">Action</th>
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

        <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Skill Decay Clock</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-normal">Refresh fading proof before it weakens.</h2>
            </div>
            <span className="rounded-lg bg-mist px-3 py-2 text-sm font-semibold text-ink/64">
              {decayWarnings.length} warning{decayWarnings.length === 1 ? "" : "s"}
            </span>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {decayWarnings.length > 0 ? (
              decayWarnings.map((row) => (
                <article key={row.skill} className="rounded-lg border border-citrine/30 bg-[#fffaf0] p-5">
                  <p className="text-sm font-semibold text-clay">{row.freshness} proof</p>
                  <h3 className="mt-3 text-lg font-semibold">Your {row.skill} proof is {row.freshness.toLowerCase()}.</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/64">
                    Complete a Micro-Proof Challenge to refresh it and improve your Proof Passport signal.
                  </p>
                </article>
              ))
            ) : (
              <article className="rounded-lg border border-fern/20 bg-mist p-5 md:col-span-2 xl:col-span-3">
                <p className="text-sm font-semibold text-fern">No stale or fading proof detected.</p>
                <p className="mt-2 text-sm leading-6 text-ink/64">Keep adding fresh proof as you complete projects and coursework.</p>
              </article>
            )}
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
          <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Skill Proof-of-Work Challenges</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-normal">Submit a micro-proof</h2>
            <div className="mt-6 grid gap-4">
              {skillChallenges.map((challenge) => {
                const draft = drafts[challenge.id] ?? "";
                return (
                  <article key={challenge.id} className="rounded-lg border border-ink/10 bg-mist p-5">
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold">{challenge.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-ink/66">{challenge.taskDescription}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 md:justify-end">
                        <span className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-fern">{challenge.targetSkill}</span>
                        <span className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-ink/60">{challenge.estimatedTime}</span>
                      </div>
                    </div>
                    <textarea
                      value={draft}
                      onChange={(event) => setDrafts((current) => ({ ...current, [challenge.id]: event.target.value }))}
                      placeholder="Write your answer or paste a short proof summary..."
                      className="mt-4 min-h-28 w-full rounded-lg border border-ink/10 bg-white p-4 text-sm leading-6 outline-none transition placeholder:text-ink/36 focus:border-fern"
                    />
                    <button
                      type="button"
                      onClick={() => submitChallenge(challenge)}
                      disabled={draft.trim().length === 0}
                      className="mt-3 rounded-lg bg-fern px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285f42] disabled:cursor-not-allowed disabled:bg-ink/25"
                    >
                      Submit Challenge
                    </button>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Skill Fingerprint</p>
            {latestFingerprint ? (
              <FingerprintCard fingerprint={latestFingerprint} />
            ) : (
              <div className="mt-5 rounded-lg border border-dashed border-ink/20 bg-mist p-5">
                <h2 className="text-2xl font-semibold tracking-normal">No challenge submitted yet.</h2>
                <p className="mt-3 text-sm leading-6 text-ink/64">
                  Submit any micro-proof challenge to generate a deterministic mock Skill Fingerprint and update the
                  Proof Passport table.
                </p>
              </div>
            )}

            {fingerprints.length > 0 ? (
              <div className="mt-6">
                <h3 className="text-lg font-semibold">Recent fingerprints</h3>
                <div className="mt-3 flex flex-col gap-3">
                  {fingerprints.slice(0, 4).map((fingerprint) => (
                    <button
                      key={fingerprint.id}
                      type="button"
                      onClick={() => setLatestFingerprint(fingerprint)}
                      className="rounded-lg border border-ink/10 bg-mist p-4 text-left transition hover:border-fern/40"
                    >
                      <p className="text-sm font-semibold">{fingerprint.title}</p>
                      <p className="mt-1 text-xs text-ink/58">
                        {fingerprint.targetSkill} - {fingerprint.score}/100
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </section>

        <section className="rounded-lg border border-citrine/30 bg-white p-5 text-sm leading-6 text-ink/66 shadow-soft">
          Challenge scoring is deterministic mock logic for the MVP. ProofPath does not call AI here and does not claim
          real university, employer, government, payroll, tax, SSM, EPF, SOCSO, or LHDN verification.
        </section>
    </PageShell>
  );
}

function PassportRow({ row }: { row: PassportSkill }) {
  return (
    <tr className="rounded-lg bg-mist shadow-sm">
      <td className="rounded-l-lg px-4 py-4 font-semibold">{row.skill}</td>
      <td className="px-4 py-4">
        <StatusBadge status={row.status} />
      </td>
      <td className="px-4 py-4 text-sm text-ink/68">{row.evidence}</td>
      <td className="px-4 py-4 text-sm font-medium text-ink/72">{row.level}</td>
      <td className="px-4 py-4">
        <FreshnessBadge freshness={row.freshness} />
      </td>
      <td className="px-4 py-4 text-sm text-ink/58">{formatDate(row.lastUpdated)}</td>
      <td className="rounded-r-lg px-4 py-4 text-sm font-semibold text-fern">{getAction(row)}</td>
    </tr>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-mist p-4">
      <p className="text-3xl font-semibold">{value}</p>
      <p className="mt-1 text-sm font-semibold text-ink/58">{label}</p>
    </article>
  );
}

function StatusBadge({ status }: { status: PassportSkill["status"] }) {
  const styleMap: Record<PassportSkill["status"], string> = {
    Missing: "bg-white text-ink/50",
    Claimed: "bg-white text-clay",
    "Partially Proven": "bg-citrine/20 text-[#805f10]",
    Proven: "bg-fern text-white",
    "Strongly Proven": "bg-ink text-white",
  };

  return <span className={`rounded-lg px-3 py-2 text-xs font-semibold ${styleMap[status]}`}>{status}</span>;
}

function FreshnessBadge({ freshness }: { freshness: PassportSkill["freshness"] }) {
  const styleMap: Record<PassportSkill["freshness"], string> = {
    Fresh: "bg-fern text-white",
    Active: "bg-citrine text-ink",
    Fading: "bg-[#fff1d6] text-clay",
    Stale: "bg-clay text-white",
    Unproven: "bg-white text-ink/50",
  };

  return <span className={`rounded-lg px-3 py-2 text-xs font-semibold ${styleMap[freshness]}`}>{freshness}</span>;
}

function FingerprintCard({ fingerprint }: { fingerprint: SkillFingerprintResult }) {
  return (
    <div className="mt-5 rounded-lg border border-fern/20 bg-mist p-5">
      <h2 className="text-2xl font-semibold tracking-normal">{fingerprint.title}</h2>
      <p className="mt-2 text-sm font-semibold text-fern">{fingerprint.targetSkill}</p>
      <div className="mt-5 rounded-lg bg-ink p-5 text-white">
        <p className="text-sm font-semibold text-white/68">Score</p>
        <p className="mt-2 text-5xl font-semibold">{fingerprint.score}/100</p>
      </div>
      <div className="mt-5">
        <p className="text-sm font-semibold">Demonstrated</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {fingerprint.demonstratedStrengths.map((strength) => (
            <span key={strength} className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-ink">
              {strength}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-5 grid gap-4">
        <div className="rounded-lg bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">Weakness</p>
          <p className="mt-2 text-sm leading-6 text-ink/68">{fingerprint.weakness}</p>
        </div>
        <div className="rounded-lg bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">Level</p>
          <p className="mt-2 text-sm leading-6 text-ink/68">{fingerprint.level}</p>
        </div>
        <div className="rounded-lg bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">Added to Proof Passport</p>
          <p className="mt-2 text-sm leading-6 text-ink/68">{formatDate(fingerprint.submittedAt)}</p>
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
  if (row.status === "Missing") return "Declare skill";
  if (row.freshness === "Stale" || row.freshness === "Fading") return "Refresh proof";
  if (row.status === "Claimed") return "Add evidence";
  if (row.status === "Partially Proven") return "Strengthen proof";
  return "Keep active";
}
