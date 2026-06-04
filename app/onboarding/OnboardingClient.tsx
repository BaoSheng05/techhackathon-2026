"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ModuleHero } from "@/components/ModuleHero";
import { PageShell } from "@/components/PageShell";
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

export function OnboardingClient() {
  const [selectedSkills, setSelectedSkills] = useState<DeclaredSkill[]>([]);
  const [evidenceBySkill, setEvidenceBySkill] = useState<EvidenceBySkill>({});
  const [workstyleAnswers, setWorkstyleAnswers] = useState<WorkstyleAnswers>(defaultWorkstyleAnswers);
  const [targetDirection, setTargetDirection] = useState<CareerDirection>("Software");
  const [blockers, setBlockers] = useState<BlockerOption[]>([]);
  const [profile, setProfile] = useState<GeneratedCareerDNA | null>(null);

  const canSubmit = selectedSkills.length > 0 && blockers.length > 0;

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
  }

  function useDemoData() {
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

    setSelectedSkills(demoSkills);
    setEvidenceBySkill(demoEvidence);
    setWorkstyleAnswers(demoWorkstyle);
    setTargetDirection("Software");
    setBlockers(["I have skills but no proof.", "I cannot explain my projects well."]);
    setProfile(null);
  }

  return (
    <PageShell className="gap-8">
      <ModuleHero
        eyebrow="Career DNA Onboarding"
        title="Find your first ProofPath signal."
        description="Declare your skills, connect lightweight evidence, answer workstyle scenarios, and generate an initial Career DNA Profile with a rule-based ProofPath Score."
        noteTitle="MVP boundary"
        note="All skill and evidence checks here are student-declared or simulated. Official verification integrations are future roadmap features."
      />

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Step 1</p>
            <h2 className="mt-3 text-2xl font-semibold">Skill Declaration</h2>
            <p className="mt-2 text-sm leading-6 text-ink/68">Select skills you can currently claim. Every selected skill starts as Claimed.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {declaredSkills.map((skill) => {
                const selected = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`rounded-lg border px-4 py-3 text-left text-sm font-semibold transition ${
                      selected ? "border-fern bg-fern text-white" : "border-ink/10 bg-mist text-ink hover:border-fern/50"
                    }`}
                  >
                    {skill}
                    {selected ? <span className="ml-2 text-xs font-medium text-white/75">Claimed</span> : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Step 2</p>
            <h2 className="mt-3 text-2xl font-semibold">Evidence Check</h2>
            <p className="mt-2 text-sm leading-6 text-ink/68">For each claimed skill, choose the strongest evidence you have right now.</p>
            <div className="mt-5 flex flex-col gap-4">
              {claimedSkillRows.length === 0 ? (
                <p className="rounded-lg border border-dashed border-ink/20 bg-mist p-4 text-sm text-ink/64">
                  Select at least one skill to begin the evidence check.
                </p>
              ) : (
                claimedSkillRows.map((row) => (
                  <div key={row.skill} className="rounded-lg border border-ink/10 bg-mist p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold">{row.skill}</p>
                      <span className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-fern">Claimed</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {evidenceOptions.map((evidence) => (
                        <button
                          key={evidence}
                          type="button"
                          onClick={() => updateEvidence(row.skill, evidence)}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                            row.evidence === evidence
                              ? "border-citrine bg-citrine text-ink"
                              : "border-ink/10 bg-white text-ink/70 hover:border-citrine/60"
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

        <section className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Step 3</p>
          <h2 className="mt-3 text-2xl font-semibold">Workstyle DNA</h2>
          <p className="mt-2 text-sm leading-6 text-ink/68">Use the scale to describe how you usually work in uncertain or demanding situations.</p>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {workstyleQuestions.map((question) => (
              <div key={question.id} className="rounded-lg border border-ink/10 bg-mist p-4">
                <p className="font-semibold">{question.question}</p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="w-24 text-xs font-medium text-ink/58">{question.lowLabel}</span>
                  <div className="grid flex-1 grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setWorkstyleAnswers((current) => ({ ...current, [question.id]: value }))}
                        className={`h-10 rounded-lg border text-sm font-semibold transition ${
                          workstyleAnswers[question.id] === value
                            ? "border-fern bg-fern text-white"
                            : "border-ink/10 bg-white text-ink/64 hover:border-fern/50"
                        }`}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                  <span className="w-24 text-right text-xs font-medium text-ink/58">{question.highLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Step 4</p>
            <h2 className="mt-3 text-2xl font-semibold">Direction</h2>
            <p className="mt-2 text-sm leading-6 text-ink/68">Choose your current target direction. You can change this later.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {careerDirections.map((direction) => (
                <button
                  key={direction}
                  type="button"
                  onClick={() => setTargetDirection(direction)}
                  className={`rounded-lg border px-4 py-3 text-left text-sm font-semibold transition ${
                    targetDirection === direction
                      ? "border-fern bg-fern text-white"
                      : "border-ink/10 bg-mist text-ink hover:border-fern/50"
                  }`}
                >
                  {direction}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Step 5</p>
            <h2 className="mt-3 text-2xl font-semibold">Current Blockers</h2>
            <p className="mt-2 text-sm leading-6 text-ink/68">Pick the blockers that feel true right now.</p>
            <div className="mt-5 grid gap-3">
              {blockerOptions.map((blocker) => {
                const selected = blockers.includes(blocker);
                return (
                  <button
                    key={blocker}
                    type="button"
                    onClick={() => toggleBlocker(blocker)}
                    className={`rounded-lg border px-4 py-3 text-left text-sm font-semibold transition ${
                      selected ? "border-clay bg-clay text-white" : "border-ink/10 bg-mist text-ink hover:border-clay/50"
                    }`}
                  >
                    {blocker}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold">Generate your Career DNA Profile</p>
            <p className="mt-1 text-sm text-ink/64">Requires at least one claimed skill and one blocker.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={useDemoData}
              className="rounded-lg border border-fern/25 bg-white px-5 py-3 text-sm font-semibold text-fern transition hover:border-fern/50 hover:bg-fern/5"
            >
              Use demo data
            </button>
            <button
              type="button"
              onClick={submitOnboarding}
              disabled={!canSubmit}
              className="rounded-lg bg-fern px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285f42] disabled:cursor-not-allowed disabled:bg-ink/25"
            >
              Generate Profile
            </button>
          </div>
        </section>

        {profile ? (
          <section className="rounded-lg border border-fern/30 bg-white p-6 shadow-soft md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Generated Career DNA</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-normal md:text-4xl">{profile.currentIdentity}</h2>
                <p className="mt-3 text-sm leading-6 text-ink/68">
                  Saved locally for the MVP dashboard. Verification remains simulated and student-declared.
                </p>
              </div>
              <div className="rounded-lg bg-ink px-6 py-5 text-white">
                <p className="text-sm font-semibold text-white/72">Initial ProofPath Score</p>
                <p className="mt-2 text-5xl font-semibold">{profile.score.overallScore}</p>
                <p className="mt-1 text-sm capitalize text-citrine">{profile.score.band}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <ProfileFact label="Workstyle Type" value={profile.workstyleType} />
              <ProfileFact label="Main Friction" value={profile.mainFriction} />
              <ProfileFact label="Strongest Signal" value={profile.strongestSignal} />
              <ProfileFact label="Target Direction" value={profile.targetDirection} />
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-lg border border-ink/10 bg-mist p-5">
                <h3 className="text-lg font-semibold">Suggested Roles</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.suggestedRoles.map((role) => (
                    <span key={role} className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-ink">
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-ink/10 bg-mist p-5">
                <h3 className="text-lg font-semibold">Claimed Skill Signals</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.selectedSkills.map((skill) => (
                    <span key={skill.name} className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-ink">
                      {skill.name}: {skill.evidence}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/dashboard" className="rounded-lg bg-citrine px-5 py-3 text-center text-sm font-semibold text-ink">
                View Dashboard
              </Link>
              <Link href="/proof-passport" className="rounded-lg border border-ink/10 px-5 py-3 text-center text-sm font-semibold text-ink">
                Build Proof Passport
              </Link>
            </div>
          </section>
        ) : null}
    </PageShell>
  );
}

function ProfileFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-mist p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">{label}</p>
      <p className="mt-2 text-base font-semibold leading-6 text-ink">{value}</p>
    </div>
  );
}
