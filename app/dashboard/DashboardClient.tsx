"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { CAREER_DNA_STORAGE_KEY, type GeneratedCareerDNA } from "@/lib/career-dna";
import { calculateDashboardProofPathScore, type ReadinessLevel } from "@/lib/scoring";

type FrictionLevel = "Low" | "Medium" | "High";

const demoProfile: GeneratedCareerDNA = {
  currentIdentity: "Data + Software Hybrid",
  workstyleType: "Independent Problem Solver",
  mainFriction: "Evidence Friction",
  strongestSignal: "Python proof via Project",
  suggestedRoles: ["Data Analyst Intern", "Analytics Engineer Intern", "Product Analyst Intern"],
  score: {
    studentId: "demo-student",
    careerDNAScore: 72,
    proofStrengthScore: 64,
    jdReadinessScore: 70,
    trustAwarenessScore: 66,
    overallScore: 68,
    band: "promising",
    explanation: ["Demo profile uses simulated onboarding data."],
  },
  selectedSkills: [
    { name: "Python", status: "Claimed", evidence: "Project" },
    { name: "SQL", status: "Claimed", evidence: "No evidence yet" },
    { name: "React", status: "Claimed", evidence: "Coursework" },
    { name: "Communication", status: "Claimed", evidence: "Presentation" },
    { name: "GitHub Documentation", status: "Claimed", evidence: "No evidence yet" },
  ],
  targetDirection: "Data",
  blockers: ["I have skills but no proof.", "I cannot explain my projects well."],
  generatedAt: "2026-06-01T08:30:00.000Z",
};

export function DashboardClient() {
  const [storedProfile, setStoredProfile] = useState<GeneratedCareerDNA | null>(null);

  useEffect(() => {
    const savedProfile = window.localStorage.getItem(CAREER_DNA_STORAGE_KEY);
    if (!savedProfile) return;

    try {
      setStoredProfile(JSON.parse(savedProfile) as GeneratedCareerDNA);
    } catch {
      setStoredProfile(null);
    }
  }, []);

  const profile = storedProfile ?? demoProfile;
  const isDemoProfile = !storedProfile;

  const provenSkills = useMemo(
    () => profile.selectedSkills.filter((skill) => skill.evidence !== "No evidence yet"),
    [profile.selectedSkills],
  );
  const claimedSkillsCount = profile.selectedSkills.length;
  const provenSkillsCount = provenSkills.length;
  const hasAnyProofEvidence = provenSkillsCount > 0;
  const hasRecentEvidence = hasAnyProofEvidence && isWithinDays(profile.generatedAt, 45);
  const workstyleMatchesTargetRole = doesWorkstyleMatchTarget(profile.workstyleType, profile.targetDirection);

  const scoreResult = calculateDashboardProofPathScore({
    provenSkillsCount,
    hasRecentEvidence,
    workstyleMatchesTargetRole,
    biggestFriction: profile.mainFriction,
    hasAnyProofEvidence,
  });

  const nextAction = getNextAction(profile, provenSkillsCount);
  const frictionMap = getFrictionMap(profile, claimedSkillsCount, provenSkillsCount);
  const biggestBlocker = getBiggestBlocker(profile);
  const lastScannedJDScore = getLastScannedJDScore(profile);
  const companyTrustSignal = getCompanyTrustSignal(scoreResult.readinessLevel);

  return (
    <PageShell>
        <header className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="rounded-lg border border-ink/10 bg-ink p-6 text-white shadow-soft md:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-citrine">ProofPath Score</p>
                <h1 className="mt-3 text-3xl font-semibold tracking-normal md:text-5xl">{profile.currentIdentity}</h1>
                <p className="mt-4 max-w-xl text-sm leading-6 text-white/70">
                  {isDemoProfile
                    ? "Demo profile shown until a student completes Career DNA Onboarding."
                    : "Generated from your locally saved Career DNA Onboarding data."}
                </p>
              </div>
              <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white/76">
                Simulated MVP data
              </span>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-[240px_1fr] md:items-center">
              <ScoreDial score={scoreResult.score} />
              <div>
                <p className="text-sm font-semibold text-white/58">Level</p>
                <p className="mt-2 text-2xl font-semibold text-citrine">{scoreResult.readinessLevel}</p>
                <p className="mt-4 text-sm leading-6 text-white/68">
                  Score is rule-based: claimed skills only help meaningfully once they have evidence. No real government,
                  payroll, tax, or university verification is claimed.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {scoreResult.breakdown.map((item) => (
                    <span key={item} className="rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white/76">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-citrine/30 bg-white p-6 shadow-soft md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Next Action</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-normal">{nextAction.title}</h2>
            <p className="mt-4 text-sm leading-6 text-ink/68">{nextAction.description}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href={nextAction.href} className="rounded-lg bg-citrine px-5 py-3 text-center text-sm font-semibold text-ink">
                {nextAction.cta}
              </Link>
              <Link href="/onboarding" className="rounded-lg border border-ink/10 px-5 py-3 text-center text-sm font-semibold text-ink">
                Recheck Career DNA
              </Link>
            </div>
          </section>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <DashboardCard label="Strongest Signal" value={profile.strongestSignal} detail="Best current proof signal from onboarding." />
          <DashboardCard label="Biggest Blocker" value={biggestBlocker} detail="Highest career friction to address next." />
          <DashboardCard label="Best-Fit Roles" value={profile.suggestedRoles.slice(0, 2).join(", ")} detail="Role fit based on skill evidence." />
          <DashboardCard label="Next Action" value={nextAction.shortLabel} detail="Most useful score-improving step." />
          <DashboardCard label="Proven Skills Count" value={provenSkillsCount.toString()} detail="Claimed skills with student evidence." />
          <DashboardCard label="Claimed Skills Count" value={claimedSkillsCount.toString()} detail="Skills declared in Career DNA." />
          <DashboardCard label="Last Scanned JD Score" value={`${lastScannedJDScore.score} / 100`} detail={lastScannedJDScore.detail} />
          <DashboardCard label="Company Trust Signal" value={companyTrustSignal.label} detail={companyTrustSignal.detail} />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Career Friction Map</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-normal">Where readiness is getting stuck</h2>
              </div>
              <p className="text-sm text-ink/58">Low, medium, and high are rule-based MVP signals.</p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {frictionMap.map((friction) => (
                <FrictionRow key={friction.label} label={friction.label} level={friction.level} detail={friction.detail} />
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Proof Snapshot</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-normal">Claimed vs proven</h2>
            <div className="mt-6 flex flex-col gap-3">
              {profile.selectedSkills.map((skill) => (
                <div key={skill.name} className="flex items-center justify-between gap-3 rounded-lg bg-mist px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold">{skill.name}</p>
                    <p className="mt-1 text-xs text-ink/58">{skill.status}</p>
                  </div>
                  <span
                    className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                      skill.evidence === "No evidence yet" ? "bg-white text-clay" : "bg-fern text-white"
                    }`}
                  >
                    {skill.evidence}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-citrine/30 bg-white p-5 text-sm leading-6 text-ink/66 shadow-soft">
          ProofPath surfaces readiness, proof, trust, and possible red-flag signals for student decision support. This
          MVP uses simulated verification data only and does not claim real SSM, EPF, SOCSO, LHDN, payroll, tax, or
          university integration.
        </section>
    </PageShell>
  );
}

function ScoreDial({ score }: { score: number }) {
  return (
    <div
      className="grid aspect-square w-full max-w-[240px] place-items-center rounded-full p-4"
      style={{ background: `conic-gradient(#d4a72c ${score * 3.6}deg, rgba(255,255,255,0.13) 0deg)` }}
    >
      <div className="grid aspect-square w-full place-items-center rounded-full bg-ink">
        <div className="text-center">
          <p className="text-6xl font-semibold tracking-normal">{score}</p>
          <p className="mt-1 text-sm font-semibold text-white/62">/ 100</p>
        </div>
      </div>
    </div>
  );
}

function DashboardCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">{label}</p>
      <p className="mt-3 min-h-14 text-xl font-semibold leading-7 text-ink">{value}</p>
      <p className="mt-3 text-sm leading-6 text-ink/62">{detail}</p>
    </article>
  );
}

function FrictionRow({ label, level, detail }: { label: string; level: FrictionLevel; detail: string }) {
  const width = level === "High" ? "w-full" : level === "Medium" ? "w-2/3" : "w-1/3";
  const color = level === "High" ? "bg-clay" : level === "Medium" ? "bg-citrine" : "bg-fern";

  return (
    <article className="rounded-lg border border-ink/10 bg-mist p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">{label}</p>
        <span className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-ink/66">{level}</span>
      </div>
      <div className="mt-4 h-2 rounded-full bg-white">
        <div className={`h-2 rounded-full ${width} ${color}`} />
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/62">{detail}</p>
    </article>
  );
}

function isWithinDays(isoDate: string, days: number) {
  const timestamp = new Date(isoDate).getTime();
  if (Number.isNaN(timestamp)) return false;

  const ageInDays = (Date.now() - timestamp) / (1000 * 60 * 60 * 24);
  return ageInDays <= days;
}

function doesWorkstyleMatchTarget(workstyleType: string, targetDirection: string) {
  if (workstyleType === "Structured Technical Builder") {
    return ["Software", "Cybersecurity"].includes(targetDirection);
  }

  if (workstyleType === "Independent Problem Solver") {
    return ["Software", "Data", "AI", "Cybersecurity"].includes(targetDirection);
  }

  if (workstyleType === "Cross-Functional Adapter" || workstyleType === "Collaborative Communicator") {
    return ["Product", "Business Analyst"].includes(targetDirection);
  }

  return targetDirection !== "AI";
}

function getBiggestBlocker(profile: GeneratedCareerDNA) {
  if (profile.mainFriction !== "Low Friction") return profile.mainFriction;
  return profile.blockers[0] ?? "No major blocker selected";
}

function getNextAction(profile: GeneratedCareerDNA, provenSkillsCount: number) {
  if (profile.mainFriction === "Evidence Friction" || provenSkillsCount === 0) {
    return {
      title: "Complete SQL Micro-Proof Challenge to improve your ProofPath Score.",
      shortLabel: "Add micro-proof",
      description:
        "Your claimed skills need stronger evidence. Add one small project, GitHub repo, coursework artifact, or presentation proof next.",
      cta: "Open Proof Passport",
      href: "/proof-passport",
    };
  }

  if (profile.mainFriction === "Confidence Friction") {
    return {
      title: "Convert one project into a clear interview story.",
      shortLabel: "Practice proof story",
      description:
        "Your next lift is communication confidence. Write a short problem, action, result summary for your strongest proof item.",
      cta: "Build Proof Story",
      href: "/proof-passport",
    };
  }

  if (profile.mainFriction === "Direction Friction") {
    return {
      title: "Scan one target JD and compare it against your proven skills.",
      shortLabel: "Scan target JD",
      description:
        "Your proof and target direction may not line up yet. Use JD X-Ray to find which skills matter for your next role.",
      cta: "Scan a JD",
      href: "/jd-xray",
    };
  }

  return {
    title: "Scan a high-fit internship and check its company trust signal.",
    shortLabel: "Check internship fit",
    description:
      "You have a usable readiness base. Your next step is checking whether the internship is worth applying for.",
    cta: "Open Value Matrix",
    href: "/value-matrix",
  };
}

function getFrictionMap(profile: GeneratedCareerDNA, claimedSkillsCount: number, provenSkillsCount: number) {
  const noProofCount = claimedSkillsCount - provenSkillsCount;

  return [
    {
      label: "Skill Friction",
      level: claimedSkillsCount < 3 ? "High" : claimedSkillsCount < 5 ? "Medium" : "Low",
      detail: `${claimedSkillsCount} claimed skills selected.`,
    },
    {
      label: "Evidence Friction",
      level: noProofCount >= Math.max(2, provenSkillsCount) ? "High" : noProofCount > 0 ? "Medium" : "Low",
      detail: `${provenSkillsCount} skills have evidence; ${noProofCount} still need proof.`,
    },
    {
      label: "Communication Friction",
      level: profile.blockers.includes("I cannot explain my projects well.") ? "High" : "Low",
      detail: profile.blockers.includes("I cannot explain my projects well.")
        ? "Project explanation needs practice."
        : "No major communication blocker selected.",
    },
    {
      label: "Confidence Friction",
      level: profile.blockers.includes("I lack confidence.") ? "High" : "Low",
      detail: profile.blockers.includes("I lack confidence.") ? "Confidence is the selected blocker." : "Confidence blocker not selected.",
    },
    {
      label: "Direction Friction",
      level: profile.mainFriction === "Direction Friction" || profile.blockers.includes("My direction is unclear.") ? "High" : "Low",
      detail:
        profile.mainFriction === "Direction Friction" || profile.blockers.includes("My direction is unclear.")
          ? "Target direction should be clarified against proof."
          : `${profile.targetDirection} is the current direction.`,
    },
    {
      label: "Location / Time Friction",
      level: profile.blockers.includes("Location or timing is difficult.") ? "Medium" : "Low",
      detail: profile.blockers.includes("Location or timing is difficult.")
        ? "Location or schedule constraints may affect applications."
        : "No location or timing blocker selected.",
    },
  ] satisfies Array<{ label: string; level: FrictionLevel; detail: string }>;
}

function getLastScannedJDScore(profile: GeneratedCareerDNA) {
  if (profile.targetDirection === "Data" || profile.targetDirection === "AI") {
    return {
      score: 72,
      detail: "Mock JD X-Ray: good learning value, clarify mentorship.",
    };
  }

  if (profile.targetDirection === "Software" || profile.targetDirection === "Cybersecurity") {
    return {
      score: 68,
      detail: "Mock JD X-Ray: useful scope, should clarify support and tools.",
    };
  }

  return {
    score: 64,
    detail: "Mock JD X-Ray: role scope needs clarification.",
  };
}

function getCompanyTrustSignal(level: ReadinessLevel) {
  if (level === "Strong Intern Candidate" || level === "High-Trust Verified Talent") {
    return {
      label: "Healthy, simulated",
      detail: "Mock trust signal shows clear internship scope and transparent stipend.",
    };
  }

  if (level === "Intern-Ready, Conditional") {
    return {
      label: "Moderate, should clarify",
      detail: "Mock trust signal suggests asking about mentorship, stipend, and reporting line.",
    };
  }

  return {
    label: "Needs clarification",
    detail: "Mock trust signal is incomplete; ask more questions before applying.",
  };
}
