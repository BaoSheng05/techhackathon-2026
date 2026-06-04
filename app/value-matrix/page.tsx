"use client";

import { useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import {
  createLocalStudentDecisionProfile,
  evaluateInternshipValue,
  getInternshipJobPosts,
  getMockStudentDecisionProfiles,
  type InternshipValueDecision,
  type MatrixQuadrant,
  type StudentDecisionProfile,
  type ValueRecommendation,
} from "@/lib/internship-value";
import { loadStoredCareerDNA, loadStoredPassport } from "@/lib/proof-passport";

const mockStudents = getMockStudentDecisionProfiles();
const jobs = getInternshipJobPosts();

export default function ValueMatrixPage() {
  const [students, setStudents] = useState<StudentDecisionProfile[]>(mockStudents);
  const [selectedStudentId, setSelectedStudentId] = useState(mockStudents[0].id);
  const [selectedJobId, setSelectedJobId] = useState(jobs[0].id);

  useEffect(() => {
    const localProfile = loadStoredCareerDNA();
    if (!localProfile) return;

    const localStudent = createLocalStudentDecisionProfile(localProfile, loadStoredPassport().fingerprints);
    setStudents([localStudent, ...mockStudents]);
    setSelectedStudentId(localStudent.id);
  }, []);

  const selectedStudent = students.find((student) => student.id === selectedStudentId) ?? students[0];
  const selectedJob = jobs.find((job) => job.id === selectedJobId) ?? jobs[0];
  const decision = useMemo(() => evaluateInternshipValue(selectedStudent, selectedJob), [selectedStudent, selectedJob]);

  return (
    <PageShell>
      {/* Module Hero */}
      <header className="animate-fade-in grid gap-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-soft md:p-8 lg:grid-cols-[1fr_0.78fr]">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>📈</span> Internship Value Matrix
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Decide if an internship is worth applying for.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink/65">
            Compare learning value against survival difficulty using student proof, Career DNA, JD X-Ray, and Company Trust DNA signals from the MVP.
          </p>
        </div>
        <div className="rounded-xl border border-citrine/30 bg-[#fffaf0] p-5">
          <p className="flex items-center gap-2 text-sm font-bold text-clay">
            <span>⚠️</span> Rule-based decision support
          </p>
          <p className="mt-3 text-sm leading-6 text-ink/65">
            This matrix uses simulated data and transparent scoring. It surfaces risk signals and questions to clarify; it does not make legal or company legitimacy claims.
          </p>
        </div>
      </header>

      <section className="animate-fade-in grid gap-6 lg:grid-cols-[340px_1fr]">
        {/* Selector Panel */}
        <aside className="flex flex-col gap-5 rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
          <div>
            <label htmlFor="student" className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
              <span>🧑‍🎓</span> Student profile
            </label>
            <select
              id="student"
              value={selectedStudentId}
              onChange={(event) => setSelectedStudentId(event.target.value)}
              className="mt-3 w-full rounded-xl border border-ink/10 bg-mist px-4 py-3 text-sm font-semibold outline-none focus:border-fern focus:bg-white transition"
            >
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>
            <p className="mt-2.5 rounded-lg bg-mist px-3 py-2 text-xs font-semibold text-ink/60">
              {selectedStudent.course} · {selectedStudent.targetDirection}
            </p>
          </div>

          <div>
            <label htmlFor="job" className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
              <span>💼</span> Internship / job post
            </label>
            <select
              id="job"
              value={selectedJobId}
              onChange={(event) => setSelectedJobId(event.target.value)}
              className="mt-3 w-full rounded-xl border border-ink/10 bg-mist px-4 py-3 text-sm font-semibold outline-none focus:border-fern focus:bg-white transition"
            >
              {jobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title}
                </option>
              ))}
            </select>
            <p className="mt-2.5 rounded-lg bg-mist px-3 py-2 text-xs font-semibold text-ink/60">
              {decision.companyName} · {selectedJob.location} · {selectedJob.workMode}
            </p>
          </div>

          <div className="rounded-xl border border-ink/10 bg-mist p-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">🛠️ Required skills</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {decision.requiredSkillNames.map((skill) => (
                <span key={skill} className="rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-ink/65 shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Signal Summary */}
          <div className="rounded-xl border border-ink/10 bg-mist p-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">Signal summary</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <SignalCard label="Company trust" value={`${decision.companyTrustScore}/100`} />
              <SignalCard label="Ghost job risk" value={decision.ghostJobRisk} />
              <SignalCard label="Missing proof" value={`${decision.missingProofSkills.length} skills`} />
              <SignalCard label="Workstyle" value={decision.student.workstyleType.split(" ")[0]} />
            </div>
          </div>
        </aside>

        {/* Matrix + Recommendation */}
        <section className="grid gap-5 xl:grid-cols-[1fr_0.82fr]">
          <MatrixVisualization decision={decision} />
          <RecommendationPanel decision={decision} />
        </section>
      </section>

      {/* Factor Panels */}
      <section className="animate-fade-in grid gap-6 lg:grid-cols-2">
        <FactorPanel
          title="Learning Value factors"
          score={decision.learningValueScore}
          maxScore={80}
          factors={decision.learningFactors}
          tone="learning"
          icon="📚"
        />
        <FactorPanel
          title="Survival Difficulty factors"
          score={decision.survivalDifficultyScore}
          maxScore={95}
          factors={decision.survivalFactors}
          tone="difficulty"
          icon="⚡"
        />
      </section>

      {/* Explanation */}
      <section className="animate-fade-in rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
          <span>💡</span> Scoring explanation
        </p>
        <ul className="mt-4 grid gap-2.5 md:grid-cols-2">
          {decision.explanation.map((item) => (
            <li key={item} className="flex items-start gap-2.5 rounded-xl bg-mist p-4 text-sm leading-6 text-ink/65">
              <span className="mt-0.5 flex-shrink-0 text-fern">→</span>
              {item}
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}

function MatrixVisualization({ decision }: { decision: InternshipValueDecision }) {
  const x = `${clampPercent(Math.round((decision.survivalDifficultyScore / 95) * 100))}%`;
  const y = `${clampPercent(Math.round((decision.learningValueScore / 80) * 100))}%`;

  return (
    <article className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>🗺️</span> Matrix visualization
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">{decision.quadrant}</h2>
        </div>
        <div className="flex gap-2">
          <ScorePill label="Learning" value={decision.learningValueScore} color="fern" />
          <ScorePill label="Difficulty" value={decision.survivalDifficultyScore} color="clay" />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-[28px_1fr] gap-3">
        <div className="flex items-center justify-center">
          <span className="-rotate-90 whitespace-nowrap text-xs font-bold uppercase tracking-[0.14em] text-ink/45">
            Learning Value
          </span>
        </div>
        <div className="relative aspect-square min-h-[280px] overflow-hidden rounded-xl border border-ink/10 bg-mist">
          <Quadrant label="High-Risk High-Growth" className="left-1/2 top-0 border-l border-ink/10 bg-[#fffaf0]" />
          <Quadrant label="Ideal Internship" className="left-0 top-0 bg-[#eef8ef]" />
          <Quadrant label="Avoid" className="bottom-0 left-1/2 border-l border-t border-ink/10 bg-[#fff0ed]" />
          <Quadrant label="Safe but Low Growth" className="bottom-0 left-0 border-t border-ink/10 bg-white" />
          <div className="absolute left-1/2 top-0 h-full w-px bg-ink/12" />
          <div className="absolute left-0 top-1/2 h-px w-full bg-ink/12" />
          {/* Dot with pulse animation */}
          <div
            className="absolute"
            style={{ left: x, bottom: y, transform: "translate(-50%, 50%)" }}
          >
            <div className="relative h-5 w-5">
              <div className="absolute inset-0 animate-ping rounded-full bg-fern/40" />
              <div className="relative h-5 w-5 rounded-full border-4 border-white bg-fern shadow-[0_2px_10px_rgba(47,111,78,0.4)]" />
            </div>
          </div>
        </div>
      </div>
      <div className="ml-10 mt-3 flex justify-between text-xs font-bold uppercase tracking-[0.14em] text-ink/45">
        <span>Low difficulty</span>
        <span>High difficulty</span>
      </div>
    </article>
  );
}

function clampPercent(value: number) {
  return Math.max(6, Math.min(94, value));
}

function RecommendationPanel({ decision }: { decision: InternshipValueDecision }) {
  return (
    <article className={`rounded-2xl border p-6 shadow-soft ${recommendationStyle(decision.recommendation)}`}>
      <p className="text-sm font-bold uppercase tracking-[0.18em]">Recommendation</p>
      <h2 className="mt-4 text-4xl font-bold tracking-tight">{decision.recommendation}</h2>
      <p className="mt-2 text-sm font-semibold">{decision.quadrant}</p>
      <div className="mt-6 rounded-xl bg-white/70 p-5 text-ink">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">Reason</p>
        <p className="mt-3 text-sm leading-6 text-ink/68">{decision.reason}</p>
      </div>
      <div className="mt-3 rounded-xl bg-white/70 p-5 text-ink">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">Suggested next action</p>
        <p className="mt-3 text-sm leading-6 text-ink/68">{decision.suggestedNextAction}</p>
      </div>
    </article>
  );
}

function FactorPanel({
  title, score, maxScore, factors, tone, icon,
}: {
  title: string;
  score: number;
  maxScore: number;
  factors: Array<{ label: string; points: number; active: boolean }>;
  tone: "learning" | "difficulty";
  icon: string;
}) {
  return (
    <article className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>{icon}</span> {title}
          </p>
          <p className="mt-2 text-sm leading-6 text-ink/58">Active factors are counted into the score using transparent MVP rules.</p>
        </div>
        <div className="flex-shrink-0 rounded-xl bg-ink px-4 py-3 text-center text-white">
          <p className="text-2xl font-bold">{score}</p>
          <p className="text-xs text-white/55">/ {maxScore}</p>
        </div>
      </div>

      {/* Score bar */}
      <div className="mt-4 h-2 rounded-full bg-mist">
        <div
          className={`h-2 rounded-full ${tone === "learning" ? "bg-fern" : "bg-clay"}`}
          style={{ width: `${(score / maxScore) * 100}%` }}
        />
      </div>

      <div className="mt-5 grid gap-2.5">
        {factors.map((factor) => (
          <div key={factor.label} className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 ${factor.active ? "bg-mist" : "bg-mist/50"}`}>
            <div>
              <p className={`text-sm font-bold ${factor.active ? "text-ink" : "text-ink/45"}`}>{factor.label}</p>
              <p className="mt-0.5 text-xs text-ink/45">{factor.active ? "✓ Detected" : "Not detected"}</p>
            </div>
            <span className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${
              factor.active
                ? tone === "learning"
                  ? "bg-fern text-white"
                  : "bg-clay text-white"
                : "bg-white text-ink/35"
            }`}>
              {factor.active ? `+${factor.points}` : "0"}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}

function Quadrant({ label, className }: { label: MatrixQuadrant; className: string }) {
  return (
    <div className={`absolute grid h-1/2 w-1/2 place-items-center p-3 text-center ${className}`}>
      <span className="text-xs font-bold leading-5 text-ink/60">{label}</span>
    </div>
  );
}

function ScorePill({ label, value, color }: { label: string; value: number; color: "fern" | "clay" }) {
  return (
    <span className={`rounded-lg px-3 py-1.5 text-xs font-bold ${color === "fern" ? "bg-fern/10 text-fern" : "bg-clay/10 text-clay"}`}>
      {label}: {value}
    </span>
  );
}

function SignalCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white p-3 shadow-sm">
      <p className="text-[10px] font-bold uppercase tracking-wide text-ink/40">{label}</p>
      <p className="mt-1 text-sm font-bold leading-5 text-ink">{value}</p>
    </div>
  );
}

function recommendationStyle(recommendation: ValueRecommendation) {
  if (recommendation === "Apply Now") return "border-fern/30 bg-[#eef8ef] text-ink";
  if (recommendation === "Repair First") return "border-citrine/40 bg-[#fffaf0] text-ink";
  if (recommendation === "Clarify First") return "border-citrine/40 bg-[#fffaf0] text-ink";
  return "border-clay/30 bg-[#fff0ed] text-clay";
}
