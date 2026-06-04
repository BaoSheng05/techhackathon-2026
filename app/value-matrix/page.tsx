"use client";

import { useEffect, useMemo, useState } from "react";
import { ModuleHero } from "@/components/ModuleHero";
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
      <ModuleHero
        eyebrow="Internship Value Matrix"
        title="Decide if an internship is worth applying for."
        description="Compare learning value against survival difficulty using student proof, Career DNA, JD X-Ray, and Company Trust DNA signals from the MVP."
        noteTitle="Rule-based decision support"
        note="This matrix uses simulated data and transparent scoring. It surfaces risk signals and questions to clarify; it does not make legal or company legitimacy claims."
      />

        <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <aside className="flex flex-col gap-5 rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
            <div>
              <label htmlFor="student" className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">
                Student profile
              </label>
              <select
                id="student"
                value={selectedStudentId}
                onChange={(event) => setSelectedStudentId(event.target.value)}
                className="mt-3 w-full rounded-lg border border-ink/10 bg-mist px-4 py-3 text-sm font-semibold outline-none focus:border-fern"
              >
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.name}
                  </option>
                ))}
              </select>
              <p className="mt-3 text-sm leading-6 text-ink/60">
                {selectedStudent.course} · {selectedStudent.targetDirection}
              </p>
            </div>

            <div>
              <label htmlFor="job" className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">
                Internship / job post
              </label>
              <select
                id="job"
                value={selectedJobId}
                onChange={(event) => setSelectedJobId(event.target.value)}
                className="mt-3 w-full rounded-lg border border-ink/10 bg-mist px-4 py-3 text-sm font-semibold outline-none focus:border-fern"
              >
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title}
                  </option>
                ))}
              </select>
              <p className="mt-3 text-sm leading-6 text-ink/60">
                {decision.companyName} · {selectedJob.location} · {selectedJob.workMode}
              </p>
            </div>

            <div className="rounded-lg bg-mist p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">Required skills</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {decision.requiredSkillNames.map((skill) => (
                  <span key={skill} className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-ink/66">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          <section className="grid gap-6 xl:grid-cols-[1fr_0.82fr]">
            <MatrixVisualization decision={decision} />
            <RecommendationPanel decision={decision} />
          </section>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <FactorPanel title="Learning Value factors" score={decision.learningValueScore} maxScore={80} factors={decision.learningFactors} tone="learning" />
          <FactorPanel
            title="Survival Difficulty factors"
            score={decision.survivalDifficultyScore}
            maxScore={95}
            factors={decision.survivalFactors}
            tone="difficulty"
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Signal summary</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <SignalCard label="Company trust score" value={`${decision.companyTrustScore}/100`} />
              <SignalCard label="Ghost job risk" value={decision.ghostJobRisk} />
              <SignalCard label="Missing proof skills" value={decision.missingProofSkills.length.toString()} />
              <SignalCard label="Workstyle" value={decision.student.workstyleType} />
            </div>
          </article>

          <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Explanation</p>
            <ul className="mt-4 flex flex-col gap-3">
              {decision.explanation.map((item) => (
                <li key={item} className="rounded-lg bg-mist p-4 text-sm leading-6 text-ink/66">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </section>
    </PageShell>
  );
}

function MatrixVisualization({ decision }: { decision: InternshipValueDecision }) {
  const x = `${clampPercent(Math.round((decision.survivalDifficultyScore / 95) * 100))}%`;
  const y = `${clampPercent(Math.round((decision.learningValueScore / 80) * 100))}%`;

  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Matrix visualization</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-normal">{decision.quadrant}</h2>
        </div>
        <div className="flex gap-2">
          <ScorePill label="Learning" value={decision.learningValueScore} />
          <ScorePill label="Difficulty" value={decision.survivalDifficultyScore} />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-[28px_1fr] gap-3">
        <div className="flex items-center justify-center">
          <span className="-rotate-90 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">
            Learning Value
          </span>
        </div>
        <div className="relative aspect-square min-h-[320px] overflow-hidden rounded-lg border border-ink/10 bg-mist">
          <Quadrant label="High-Risk High-Growth" className="left-1/2 top-0 border-l border-ink/10 bg-[#fffaf0]" />
          <Quadrant label="Ideal Internship" className="left-0 top-0 bg-[#eef8ef]" />
          <Quadrant label="Avoid" className="bottom-0 left-1/2 border-l border-t border-ink/10 bg-[#fff0ed]" />
          <Quadrant label="Safe but Low Growth" className="bottom-0 left-0 border-t border-ink/10 bg-white" />
          <div className="absolute left-1/2 top-0 h-full w-px bg-ink/10" />
          <div className="absolute left-0 top-1/2 h-px w-full bg-ink/10" />
          <div
            className="absolute h-5 w-5 -translate-x-1/2 translate-y-1/2 rounded-full border-4 border-white bg-fern shadow-soft"
            style={{ left: x, bottom: y }}
            aria-label="Selected internship position"
          />
        </div>
      </div>
      <div className="ml-10 mt-3 flex justify-between text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">
        <span>Low survival difficulty</span>
        <span>High survival difficulty</span>
      </div>
    </article>
  );
}

function clampPercent(value: number) {
  return Math.max(4, Math.min(96, value));
}

function RecommendationPanel({ decision }: { decision: InternshipValueDecision }) {
  return (
    <article className={`rounded-lg border p-6 shadow-soft ${recommendationStyle(decision.recommendation)}`}>
      <p className="text-sm font-semibold uppercase tracking-[0.18em]">Recommendation</p>
      <h2 className="mt-4 text-4xl font-semibold tracking-normal">{decision.recommendation}</h2>
      <p className="mt-3 text-sm font-semibold">{decision.quadrant}</p>
      <div className="mt-6 rounded-lg bg-white/70 p-5 text-ink">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">Reason</p>
        <p className="mt-3 text-sm leading-6 text-ink/70">{decision.reason}</p>
      </div>
      <div className="mt-4 rounded-lg bg-white/70 p-5 text-ink">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">Suggested next action</p>
        <p className="mt-3 text-sm leading-6 text-ink/70">{decision.suggestedNextAction}</p>
      </div>
    </article>
  );
}

function FactorPanel({
  title,
  score,
  maxScore,
  factors,
  tone,
}: {
  title: string;
  score: number;
  maxScore: number;
  factors: Array<{ label: string; points: number; active: boolean }>;
  tone: "learning" | "difficulty";
}) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">{title}</p>
          <p className="mt-3 text-sm leading-6 text-ink/62">
            Active factors are counted into the score using transparent MVP rules.
          </p>
        </div>
        <div className="rounded-lg bg-ink px-4 py-3 text-right text-white">
          <p className="text-2xl font-semibold">{score}</p>
          <p className="text-xs text-white/60">/ {maxScore}</p>
        </div>
      </div>
      <div className="mt-5 grid gap-3">
        {factors.map((factor) => (
          <div key={factor.label} className="flex items-center justify-between gap-3 rounded-lg bg-mist p-4">
            <div>
              <p className="text-sm font-semibold">{factor.label}</p>
              <p className="mt-1 text-xs text-ink/50">{factor.active ? "Detected" : "Not detected"}</p>
            </div>
            <span
              className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                factor.active
                  ? tone === "learning"
                    ? "bg-fern text-white"
                    : "bg-clay text-white"
                  : "bg-white text-ink/42"
              }`}
            >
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
    <div className={`absolute grid h-1/2 w-1/2 place-items-center p-4 text-center ${className}`}>
      <span className="text-sm font-semibold leading-5 text-ink/70">{label}</span>
    </div>
  );
}

function ScorePill({ label, value }: { label: string; value: number }) {
  return (
    <span className="rounded-lg bg-mist px-3 py-2 text-xs font-semibold text-ink/66">
      {label}: {value}
    </span>
  );
}

function SignalCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-mist p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">{label}</p>
      <p className="mt-2 text-lg font-semibold leading-6">{value}</p>
    </div>
  );
}

function recommendationStyle(recommendation: ValueRecommendation) {
  if (recommendation === "Apply Now") return "border-fern/30 bg-mist text-ink";
  if (recommendation === "Repair First") return "border-citrine/40 bg-[#fffaf0] text-ink";
  if (recommendation === "Clarify First") return "border-citrine/40 bg-[#fffaf0] text-ink";
  return "border-clay/30 bg-[#fff0ed] text-clay";
}
