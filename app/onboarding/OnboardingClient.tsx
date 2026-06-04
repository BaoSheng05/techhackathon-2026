"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  blockerOptions,
  CAREER_DNA_STORAGE_KEY,
  careerDirections,
  declaredSkills,
  evidenceOptions,
  generateCareerDNA,
  workstyleQuestions,
  type BlockerOption,
  type CareerDirection,
  type DeclaredSkill,
  type EvidenceBySkill,
  type EvidenceOption,
  type GeneratedCareerDNA,
  type WorkstyleAnswers,
} from "@/lib/career-dna";

const defaultWorkstyleAnswers = Object.fromEntries(workstyleQuestions.map((question) => [question.id, 3])) as WorkstyleAnswers;
const demoSkills: DeclaredSkill[] = ["Python", "SQL", "React", "Backend API", "Communication"];
const demoEvidence: EvidenceBySkill = {
  Python: "Project",
  SQL: "Coursework",
  React: "GitHub repo",
  "Backend API": "No evidence yet",
  Communication: "Presentation",
};
const demoWorkstyle: WorkstyleAnswers = {
  vagueTasks: 4,
  debugAlone: 4,
  stepByStep: 2,
  communicateOften: 4,
  repetitiveTasks: 3,
  fastChange: 4,
};
const demoBlockers: BlockerOption[] = ["I have skills but no proof.", "I cannot explain my projects well."];

const steps = [
  { number: 1, label: "Skills", icon: "🛠️" },
  { number: 2, label: "Evidence", icon: "📁" },
  { number: 3, label: "Workstyle", icon: "🧠" },
  { number: 4, label: "Direction", icon: "🎯" },
  { number: 5, label: "Blockers", icon: "🚧" },
];

export function OnboardingClient() {
  const [selectedSkills, setSelectedSkills] = useState<DeclaredSkill[]>([]);
  const [evidenceBySkill, setEvidenceBySkill] = useState<EvidenceBySkill>({});
  const [workstyleAnswers, setWorkstyleAnswers] = useState<WorkstyleAnswers>(defaultWorkstyleAnswers);
  const [targetDirection, setTargetDirection] = useState<CareerDirection>("Software");
  const [blockers, setBlockers] = useState<BlockerOption[]>([]);
  const [profile, setProfile] = useState<GeneratedCareerDNA | null>(null);
  const [justGenerated, setJustGenerated] = useState(false);

  const canSubmit = selectedSkills.length > 0 && blockers.length > 0;

  // Calculate progress
  const completedSteps = [
    selectedSkills.length > 0,
    selectedSkills.length > 0 && Object.values(evidenceBySkill).some((e) => e !== "No evidence yet"),
    true, // workstyle always has defaults
    true, // direction always has a default
    blockers.length > 0,
  ];
  const progress = Math.round((completedSteps.filter(Boolean).length / 5) * 100);

  const claimedSkillRows = useMemo(
    () =>
      selectedSkills.map((skill) => ({
        skill,
        evidence: evidenceBySkill[skill] ?? "No evidence yet",
      })),
    [selectedSkills, evidenceBySkill],
  );

  function toggleSkill(skill: DeclaredSkill) {
    setSelectedSkills((current) => {
      if (current.includes(skill)) {
        setEvidenceBySkill((evidence) => {
          const next = { ...evidence };
          delete next[skill];
          return next;
        });
        return current.filter((item) => item !== skill);
      }

      setEvidenceBySkill((evidence) => ({ ...evidence, [skill]: "No evidence yet" }));
      return [...current, skill];
    });
  }

  function updateEvidence(skill: DeclaredSkill, evidence: EvidenceOption) {
    setEvidenceBySkill((current) => ({ ...current, [skill]: evidence }));
  }

  function toggleBlocker(blocker: BlockerOption) {
    setBlockers((current) => (current.includes(blocker) ? current.filter((item) => item !== blocker) : [...current, blocker]));
  }

  function submitOnboarding() {
    if (!canSubmit) return;

    const generatedProfile = generateCareerDNA({
      selectedSkills,
      evidenceBySkill,
      workstyleAnswers,
      targetDirection,
      blockers,
    });

    window.localStorage.setItem(CAREER_DNA_STORAGE_KEY, JSON.stringify(generatedProfile));
    setProfile(generatedProfile);
    setJustGenerated(true);
    setTimeout(() => {
      document.getElementById("profile-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  function useDemoData() {
    const generatedProfile = generateCareerDNA({
      selectedSkills: demoSkills,
      evidenceBySkill: demoEvidence,
      workstyleAnswers: demoWorkstyle,
      targetDirection: "Software",
      blockers: demoBlockers,
    });

    setSelectedSkills(demoSkills);
    setEvidenceBySkill(demoEvidence);
    setWorkstyleAnswers(demoWorkstyle);
    setTargetDirection("Software");
    setBlockers(demoBlockers);
    window.localStorage.setItem(CAREER_DNA_STORAGE_KEY, JSON.stringify(generatedProfile));
    setProfile(generatedProfile);
    setJustGenerated(true);
    setTimeout(() => {
      document.getElementById("profile-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  return (
    <main className="min-h-screen bg-[#f6f8f3] px-5 py-6 text-ink md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        {/* Module Hero */}
        <header className="animate-fade-in grid gap-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-soft md:p-8 lg:grid-cols-[1fr_0.78fr]">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
              <span>🧬</span> Career DNA Onboarding
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Find your first ProofPath signal.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ink/65">
              Declare your skills, connect lightweight evidence, answer workstyle scenarios, and generate an initial Career DNA Profile with a rule-based ProofPath Score.
            </p>
          </div>
          <div className="rounded-xl border border-citrine/30 bg-[#fffaf0] p-5">
            <p className="flex items-center gap-2 text-sm font-bold text-clay">
              <span>⚠️</span> MVP boundary
            </p>
            <p className="mt-3 text-sm leading-6 text-ink/65">
              All skill and evidence checks here are student-declared or simulated. Official verification integrations are future roadmap features.
            </p>
          </div>
        </header>

        {/* Progress bar */}
        <div className="animate-fade-in rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-bold text-ink">Onboarding progress</p>
            <span className={`rounded-lg px-3 py-1.5 text-xs font-bold ${progress === 100 ? "bg-fern text-white" : "bg-mist text-ink/60"}`}>
              {progress}% complete
            </span>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-mist">
            <div
              className="h-full rounded-full bg-gradient-to-r from-fern to-[#4a9f6e] transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
            {steps.map((step, index) => {
              const done = completedSteps[index];
              return (
                <div key={step.number} className="flex flex-shrink-0 items-center gap-2">
                  <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all ${done ? "bg-fern text-white" : "bg-mist text-ink/40"}`}>
                    {done ? "✓" : step.number}
                  </div>
                  <span className={`text-xs font-semibold ${done ? "text-fern" : "text-ink/45"}`}>{step.label}</span>
                  {index < steps.length - 1 && (
                    <div className={`h-px w-6 ${done ? "bg-fern/40" : "bg-ink/10"}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 1 & 2: Skills + Evidence */}
        <section className="animate-fade-in grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
              <span>🛠️</span> Step 1
            </p>
            <h2 className="mt-3 text-2xl font-bold">Skill Declaration</h2>
            <p className="mt-2 text-sm leading-6 text-ink/65">Select skills you can currently claim. Every selected skill starts as Claimed.</p>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {declaredSkills.map((skill) => {
                const selected = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    id={`skill-${skill.replace(/\s+/g, "-").toLowerCase()}`}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all duration-150 ${
                      selected
                        ? "border-fern bg-fern text-white shadow-[0_2px_12px_rgba(47,111,78,0.25)]"
                        : "border-ink/10 bg-mist text-ink hover:border-fern/40 hover:bg-fern/5"
                    }`}
                  >
                    <span className="flex items-center justify-between">
                      {skill}
                      {selected ? (
                        <span className="rounded-md bg-white/20 px-2 py-0.5 text-xs font-bold text-white/85">✓ Claimed</span>
                      ) : (
                        <span className="text-ink/30">+</span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            {selectedSkills.length > 0 && (
              <p className="mt-3 text-xs font-semibold text-fern">
                {selectedSkills.length} skill{selectedSkills.length !== 1 ? "s" : ""} selected
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
              <span>📁</span> Step 2
            </p>
            <h2 className="mt-3 text-2xl font-bold">Evidence Check</h2>
            <p className="mt-2 text-sm leading-6 text-ink/65">For each claimed skill, choose the strongest evidence you have right now.</p>
            <div className="mt-5 flex flex-col gap-4">
              {claimedSkillRows.length === 0 ? (
                <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-ink/20 bg-mist p-8 text-center">
                  <span className="text-3xl">📋</span>
                  <p className="text-sm font-semibold text-ink/55">Select at least one skill to begin the evidence check.</p>
                </div>
              ) : (
                claimedSkillRows.map((row) => (
                  <div key={row.skill} className="animate-slide-in rounded-xl border border-ink/10 bg-mist p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-bold">{row.skill}</p>
                      <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                        row.evidence === "No evidence yet" ? "bg-white text-clay" : "bg-fern/10 text-fern"
                      }`}>
                        {row.evidence === "No evidence yet" ? "No evidence yet" : "✓ " + row.evidence}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {evidenceOptions.map((evidence) => (
                        <button
                          key={evidence}
                          type="button"
                          onClick={() => updateEvidence(row.skill, evidence)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-all ${
                            row.evidence === evidence
                              ? "border-citrine bg-citrine text-ink shadow-[0_2px_8px_rgba(212,167,44,0.25)]"
                              : "border-ink/10 bg-white text-ink/65 hover:border-citrine/50 hover:bg-citrine/5"
                          }`}
                        >
                          {evidence}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Step 3: Workstyle DNA */}
        <section className="animate-fade-in rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>🧠</span> Step 3
          </p>
          <h2 className="mt-3 text-2xl font-bold">Workstyle DNA</h2>
          <p className="mt-2 text-sm leading-6 text-ink/65">Use the scale to describe how you usually work in uncertain or demanding situations.</p>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {workstyleQuestions.map((question) => (
              <div key={question.id} className="rounded-xl border border-ink/10 bg-mist p-5">
                <p className="font-bold leading-6">{question.question}</p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="w-24 text-xs font-semibold text-ink/50 leading-5">{question.lowLabel}</span>
                  <div className="grid flex-1 grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setWorkstyleAnswers((current) => ({ ...current, [question.id]: value }))}
                        className={`h-11 rounded-xl border text-sm font-bold transition-all ${
                          workstyleAnswers[question.id] === value
                            ? "border-fern bg-fern text-white shadow-[0_2px_10px_rgba(47,111,78,0.25)] scale-105"
                            : "border-ink/10 bg-white text-ink/55 hover:border-fern/40 hover:text-fern"
                        }`}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                  <span className="w-24 text-right text-xs font-semibold text-ink/50 leading-5">{question.highLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Step 4 & 5: Direction + Blockers */}
        <section className="animate-fade-in grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
              <span>🎯</span> Step 4
            </p>
            <h2 className="mt-3 text-2xl font-bold">Direction</h2>
            <p className="mt-2 text-sm leading-6 text-ink/65">Choose your current target direction. You can change this later.</p>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {careerDirections.map((direction) => (
                <button
                  key={direction}
                  type="button"
                  onClick={() => setTargetDirection(direction)}
                  className={`rounded-xl border px-4 py-3 text-left text-sm font-bold transition-all ${
                    targetDirection === direction
                      ? "border-fern bg-fern text-white shadow-[0_2px_12px_rgba(47,111,78,0.25)]"
                      : "border-ink/10 bg-mist text-ink hover:border-fern/40 hover:bg-fern/5"
                  }`}
                >
                  {targetDirection === direction && <span className="mr-2">✓</span>}
                  {direction}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
              <span>🚧</span> Step 5
            </p>
            <h2 className="mt-3 text-2xl font-bold">Current Blockers</h2>
            <p className="mt-2 text-sm leading-6 text-ink/65">Pick the blockers that feel true right now. Required to generate profile.</p>
            <div className="mt-5 grid gap-2.5">
              {blockerOptions.map((blocker) => {
                const selected = blockers.includes(blocker);
                return (
                  <button
                    key={blocker}
                    type="button"
                    onClick={() => toggleBlocker(blocker)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
                      selected
                        ? "border-clay bg-clay text-white shadow-[0_2px_12px_rgba(184,92,56,0.22)]"
                        : "border-ink/10 bg-mist text-ink hover:border-clay/40 hover:bg-clay/5"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {selected && <span>✓</span>}
                      {blocker}
                    </span>
                  </button>
                );
              })}
            </div>
            {blockers.length > 0 && (
              <p className="mt-3 text-xs font-semibold text-clay">
                {blockers.length} blocker{blockers.length !== 1 ? "s" : ""} selected
              </p>
            )}
          </div>
        </section>

        {/* Generate Profile CTA */}
        <section className="animate-fade-in rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-bold">Generate your Career DNA Profile</p>
              <p className="mt-1 text-sm text-ink/60">
                {!canSubmit
                  ? `Missing: ${selectedSkills.length === 0 ? "skill selection" : ""}${selectedSkills.length === 0 && blockers.length === 0 ? " + " : ""}${blockers.length === 0 ? "blocker selection" : ""}`
                  : "Ready to generate! All required inputs are complete."}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={useDemoData}
                className="rounded-xl border border-fern/25 bg-white px-5 py-3 text-sm font-bold text-fern transition hover:border-fern/50 hover:bg-fern/5"
              >
                Use demo data + generate
              </button>
              <button
                id="generate-profile-btn"
                type="button"
                onClick={submitOnboarding}
                disabled={!canSubmit}
                className={`rounded-xl px-5 py-3 text-sm font-bold text-white transition-all ${
                  canSubmit
                    ? "bg-fern shadow-[0_4px_16px_rgba(47,111,78,0.3)] hover:bg-[#285f42] hover:-translate-y-0.5"
                    : "cursor-not-allowed bg-ink/20"
                }`}
              >
                {canSubmit ? "✨ Generate Profile" : "Generate Profile"}
              </button>
            </div>
          </div>
          {canSubmit && (
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-fern/5 px-4 py-2.5">
              <span className="text-sm">✅</span>
              <p className="text-xs font-semibold text-fern">
                {selectedSkills.length} skill{selectedSkills.length !== 1 ? "s" : ""} · {blockers.length} blocker{blockers.length !== 1 ? "s" : ""} · Direction: {targetDirection}
              </p>
            </div>
          )}
        </section>

        {/* Generated Profile Result */}
        {profile ? (
          <section id="profile-result" className={`rounded-2xl border border-fern/30 bg-white p-6 shadow-soft md:p-8 ${justGenerated ? "animate-scale-in" : ""}`}>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
                  <span>✅</span> Generated Career DNA
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{profile.currentIdentity}</h2>
                <p className="mt-3 text-sm leading-6 text-ink/65">
                  Saved locally for the MVP dashboard. Verification remains simulated and student-declared.
                </p>
              </div>
              <div className="rounded-2xl bg-ink px-6 py-5 text-white">
                <p className="text-sm font-semibold text-white/65">Initial ProofPath Score</p>
                <p className="mt-2 text-5xl font-bold">{profile.score.overallScore}</p>
                <p className="mt-1 text-sm font-bold capitalize text-citrine">{profile.score.band}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <ProfileFact label="Workstyle Type" value={profile.workstyleType} icon="🧠" />
              <ProfileFact label="Main Friction" value={profile.mainFriction} icon="🚧" />
              <ProfileFact label="Strongest Signal" value={profile.strongestSignal} icon="⚡" />
              <ProfileFact label="Target Direction" value={profile.targetDirection} icon="🎯" />
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-ink/10 bg-mist p-5">
                <h3 className="font-bold">🎯 Suggested Roles</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.suggestedRoles.map((role) => (
                    <span key={role} className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-ink shadow-sm">
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-ink/10 bg-mist p-5">
                <h3 className="font-bold">🛠️ Claimed Skill Signals</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.selectedSkills.map((skill) => (
                    <span key={skill.name} className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                      skill.evidence === "No evidence yet" ? "bg-white text-clay" : "bg-fern/10 text-fern"
                    }`}>
                      {skill.name}: {skill.evidence}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-citrine px-5 py-3 text-center text-sm font-bold text-ink shadow-[0_4px_16px_rgba(212,167,44,0.3)] transition hover:bg-[#e0b63e] hover:-translate-y-0.5"
              >
                📊 View Dashboard
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/proof-passport"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-ink/12 bg-mist px-5 py-3 text-center text-sm font-bold text-ink transition hover:border-fern/30 hover:bg-fern/5"
              >
                🪪 Build Proof Passport
              </Link>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}

function ProfileFact({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-mist p-4">
      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-ink/45">
        <span>{icon}</span>{label}
      </p>
      <p className="mt-2 text-base font-bold leading-6 text-ink">{value}</p>
    </div>
  );
}
