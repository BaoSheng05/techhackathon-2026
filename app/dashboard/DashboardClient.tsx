"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { CAREER_DNA_STORAGE_KEY, type GeneratedCareerDNA } from "@/lib/career-dna";
import { calculateDashboardProofPathScore, type ReadinessLevel } from "@/lib/scoring";
import { buildMomentumPlan, type MomentumMission, type MomentumPlan } from "@/lib/wow-engagement";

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
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedProfile = window.localStorage.getItem(CAREER_DNA_STORAGE_KEY);
    if (!savedProfile) {
      setLoaded(true);
      return;
    }

    try {
      setStoredProfile(JSON.parse(savedProfile) as GeneratedCareerDNA);
    } catch {
      setStoredProfile(null);
    }
    setLoaded(true);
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
  const momentumPlan = buildMomentumPlan({
    claimedSkillsCount,
    provenSkillsCount,
    hasRecentEvidence,
    workstyleMatchesTargetRole,
    biggestFriction: profile.mainFriction,
    score: scoreResult.score,
  });

  if (!loaded) {
    return (
      <PageShell>
        <div className="flex flex-col gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-32 rounded-2xl" />
          ))}
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      {/* Demo banner */}
      {isDemoProfile && (
        <div className="animate-fade-in flex items-center justify-between gap-4 rounded-2xl border border-citrine/30 bg-[#fffaf0] px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-lg">💡</span>
            <div>
              <p className="text-sm font-bold text-clay">Demo profile active</p>
              <p className="text-xs font-medium text-ink/60">Complete Career DNA Onboarding to personalise this dashboard.</p>
            </div>
          </div>
          <Link href="/onboarding" className="flex-shrink-0 rounded-xl bg-citrine px-4 py-2 text-xs font-bold text-ink transition hover:bg-[#e0b63e]">
            Start Onboarding →
          </Link>
        </div>
      )}

      {/* Header: Score + Next Action */}
      <header className="animate-fade-in grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-2xl border border-ink/10 bg-ink p-6 text-white shadow-soft md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-citrine">
                <span>📊</span> ProofPath Score
              </p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{profile.currentIdentity}</h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
                {isDemoProfile
                  ? "Demo profile shown until a student completes Career DNA Onboarding."
                  : "Generated from your locally saved Career DNA Onboarding data."}
              </p>
            </div>
            <span className="flex-shrink-0 rounded-xl border border-white/12 bg-white/8 px-3 py-2 text-xs font-bold text-white/65">
              Simulated MVP data
            </span>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-[220px_1fr] md:items-center">
            <ScoreDial score={scoreResult.score} />
            <div>
              <p className="text-sm font-semibold text-white/55">Career Readiness Level</p>
              <p className="mt-2 text-xl font-bold text-citrine">{scoreResult.readinessLevel}</p>
              <p className="mt-3 text-sm leading-6 text-white/62">
                Score is rule-based: claimed skills only help meaningfully once they have evidence.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {scoreResult.breakdown.map((item) => (
                  <span key={item} className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/70">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-citrine/30 bg-white p-6 shadow-soft md:p-8">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-clay">
            <span>⚡</span> Next Action
          </p>
          <h2 className="mt-4 text-2xl font-bold tracking-tight">{nextAction.title}</h2>
          <p className="mt-4 text-sm leading-6 text-ink/65">{nextAction.description}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={nextAction.href}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-citrine px-5 py-3 text-center text-sm font-bold text-ink shadow-[0_4px_14px_rgba(212,167,44,0.28)] transition hover:bg-[#e0b63e] hover:-translate-y-0.5"
            >
              {nextAction.cta}
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link href="/onboarding" className="inline-flex items-center justify-center rounded-xl border border-ink/12 px-5 py-3 text-center text-sm font-bold text-ink transition hover:border-fern/30 hover:bg-fern/5">
              Recheck Career DNA
            </Link>
          </div>
        </section>
      </header>

      {/* Metric Cards */}
      <section className="animate-fade-in grid gap-4 md:grid-cols-2 xl:grid-cols-4 animate-children">
        <DashboardCard label="Strongest Signal" value={profile.strongestSignal} detail="Best current proof signal from onboarding." icon="⚡" />
        <DashboardCard label="Biggest Blocker" value={biggestBlocker} detail="Highest career friction to address next." icon="🚧" />
        <DashboardCard label="Best-Fit Roles" value={profile.suggestedRoles.slice(0, 2).join(", ")} detail="Role fit based on skill evidence." icon="🎯" />
        <DashboardCard label="Next Action" value={nextAction.shortLabel} detail="Most useful score-improving step." icon="⚡" />
        <DashboardCard label="Proven Skills" value={provenSkillsCount.toString()} detail="Claimed skills with student evidence." icon="✅" accent={provenSkillsCount > 0 ? "fern" : "clay"} />
        <DashboardCard label="Claimed Skills" value={claimedSkillsCount.toString()} detail="Skills declared in Career DNA." icon="📋" />
        <DashboardCard label="Last Scanned JD" value={`${lastScannedJDScore.score} / 100`} detail={lastScannedJDScore.detail} icon="🔍" />
        <DashboardCard label="Company Trust Signal" value={companyTrustSignal.label} detail={companyTrustSignal.detail} icon="🏢" />
      </section>

      <MomentumMissionPanel plan={momentumPlan} currentScore={scoreResult.score} />

      {/* Friction Map + Proof Snapshot */}
      <section className="animate-fade-in grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
                <span>🗺️</span> Career Friction Map
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight">Where readiness is getting stuck</h2>
            </div>
            <p className="text-sm text-ink/55">Low, medium, and high are rule-based MVP signals.</p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {frictionMap.map((friction) => (
              <FrictionRow key={friction.label} label={friction.label} level={friction.level} detail={friction.detail} />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>🪪</span> Proof Snapshot
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight">Claimed vs proven</h2>
          <div className="mt-6 flex flex-col gap-2.5">
            {profile.selectedSkills.map((skill) => (
              <div key={skill.name} className="flex items-center justify-between gap-3 rounded-xl bg-mist px-4 py-3">
                <div>
                  <p className="text-sm font-bold">{skill.name}</p>
                  <p className="mt-0.5 text-xs text-ink/50">{skill.status}</p>
                </div>
                <span className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  skill.evidence === "No evidence yet" ? "bg-white text-clay" : "bg-fern/10 text-fern"
                }`}>
                  {skill.evidence === "No evidence yet" ? "No evidence" : "✓ " + skill.evidence}
                </span>
              </div>
            ))}
          </div>

          <Link href="/proof-passport" className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-fern/25 py-3 text-sm font-bold text-fern transition hover:bg-fern/5">
            Open Proof Passport →
          </Link>
        </div>
      </section>

      {/* Quick Links */}
      <section className="animate-fade-in grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { href: "/jd-xray", icon: "🔍", label: "Scan a JD", desc: "Check a job description for risk signals" },
          { href: "/company-trust", icon: "🏢", label: "Company Trust", desc: "Review simulated company trust signals" },
          { href: "/value-matrix", icon: "📈", label: "Value Matrix", desc: "Score if an internship is worth applying" },
          { href: "/proof-passport", icon: "🪪", label: "Proof Passport", desc: "Add evidence to your skills" },
        ].map((link) => (
          <Link key={link.href} href={link.href} className="group card-hover rounded-xl border border-ink/10 bg-white p-4 shadow-soft transition hover:border-fern/25">
            <span className="text-2xl">{link.icon}</span>
            <p className="mt-3 text-sm font-bold text-ink transition group-hover:text-fern">{link.label}</p>
            <p className="mt-1 text-xs leading-5 text-ink/55">{link.desc}</p>
          </Link>
        ))}
      </section>

      {/* Disclaimer */}
      <section className="animate-fade-in rounded-xl border border-citrine/25 bg-white px-5 py-4 text-sm leading-6 text-ink/60 shadow-soft">
        <span className="mr-2 font-bold text-clay">⚠️</span>
        ProofPath surfaces readiness, proof, trust, and possible red-flag signals for student decision support. This MVP uses simulated verification data only and does not claim real SSM, EPF, SOCSO, LHDN, payroll, tax, or university integration.
      </section>
    </PageShell>
  );
}

function MomentumMissionPanel({ plan, currentScore }: { plan: MomentumPlan; currentScore: number }) {
  return (
    <section className="animate-fade-in rounded-2xl border border-ink/10 bg-ink p-6 text-white shadow-soft md:p-8">
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-citrine">
            <span>⚡</span> Momentum Missions
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">Turn the next small action into visible readiness.</h2>
          <p className="mt-4 text-sm leading-6 text-white/62">{plan.headline}</p>

          <div className="mt-6 rounded-xl bg-white/8 p-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/42">Current score</p>
                <p className="mt-1 text-3xl font-bold">{currentScore}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/42">After missions</p>
                <p className="mt-1 text-3xl font-bold text-citrine">{plan.momentumScore}</p>
              </div>
            </div>
            <div className="mt-4 h-2 rounded-full bg-white/12">
              <div className="h-2 rounded-full bg-citrine" style={{ width: `${plan.momentumScore}%` }} />
            </div>
            <p className="mt-3 text-xs font-semibold text-white/48">
              Estimated lift: +{plan.totalPotentialLift}. Rule-based preview, not a guarantee.
            </p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {plan.missions.map((mission) => (
            <MissionCard key={mission.id} mission={mission} />
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-white/10 bg-white/7 px-4 py-3 text-xs font-semibold leading-5 text-white/55">
        Designed for healthy engagement: no fake scarcity, hidden streak penalties, or official verification claims.
      </div>
    </section>
  );
}

function MissionCard({ mission }: { mission: MomentumMission }) {
  return (
    <Link href={mission.href} className="group flex min-h-[220px] flex-col justify-between rounded-xl border border-white/12 bg-white/8 p-5 transition hover:border-citrine/60 hover:bg-white/12">
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${missionSignalStyle(mission.signal)}`}>
            {mission.signal}
          </span>
          <span className="rounded-lg bg-citrine px-2.5 py-1.5 text-xs font-bold text-ink">
            +{mission.estimatedScoreLift}
          </span>
        </div>
        <h3 className="mt-4 text-xl font-bold tracking-tight text-white transition group-hover:text-citrine">{mission.title}</h3>
        <p className="mt-3 text-sm leading-6 text-white/60">{mission.description}</p>
      </div>
      <p className="mt-5 text-sm font-bold text-citrine">
        {mission.cta} →
      </p>
    </Link>
  );
}

function missionSignalStyle(signal: MomentumMission["signal"]) {
  if (signal === "Proof") return "bg-fern text-white";
  if (signal === "Trust") return "bg-[#eef8ef] text-fern";
  if (signal === "Confidence") return "bg-citrine text-ink";
  return "bg-white text-ink/65";
}

function ScoreDial({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 54;
  const strokeDash = (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-[140px] w-[140px]">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="12" />
          <circle
            cx="60" cy="60" r="54" fill="none"
            stroke="#d4a72c"
            strokeWidth="12"
            strokeDasharray={`${strokeDash} ${circumference}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-4xl font-bold">{score}</p>
          <p className="text-xs font-semibold text-white/55">/ 100</p>
        </div>
      </div>
    </div>
  );
}

function DashboardCard({ label, value, detail, icon, accent }: { label: string; value: string; detail: string; icon: string; accent?: "fern" | "clay" }) {
  return (
    <article className="card-hover rounded-xl border border-ink/10 bg-white p-5 shadow-soft">
      <div className="flex items-start gap-2">
        <span className="text-lg">{icon}</span>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">{label}</p>
      </div>
      <p className={`mt-3 min-h-14 text-xl font-bold leading-7 ${accent === "fern" ? "text-fern" : accent === "clay" ? "text-clay" : "text-ink"}`}>
        {value}
      </p>
      <p className="mt-2 text-xs leading-5 text-ink/55">{detail}</p>
    </article>
  );
}

function FrictionRow({ label, level, detail }: { label: string; level: FrictionLevel; detail: string }) {
  const width = level === "High" ? "w-full" : level === "Medium" ? "w-2/3" : "w-1/3";
  const color = level === "High" ? "bg-clay" : level === "Medium" ? "bg-citrine" : "bg-fern";
  const badgeColor = level === "High" ? "bg-clay/10 text-clay" : level === "Medium" ? "bg-citrine/20 text-[#7a5b0c]" : "bg-fern/10 text-fern";

  return (
    <article className="rounded-xl border border-ink/10 bg-mist p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold">{label}</p>
        <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${badgeColor}`}>{level}</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-white">
        <div className={`h-2 rounded-full progress-animate ${width} ${color}`} />
      </div>
      <p className="mt-2.5 text-xs leading-5 text-ink/58">{detail}</p>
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
  if (workstyleType === "Structured Technical Builder") return ["Software", "Cybersecurity"].includes(targetDirection);
  if (workstyleType === "Independent Problem Solver") return ["Software", "Data", "AI", "Cybersecurity"].includes(targetDirection);
  if (workstyleType === "Cross-Functional Adapter" || workstyleType === "Collaborative Communicator") return ["Product", "Business Analyst"].includes(targetDirection);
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
      description: "Your claimed skills need stronger evidence. Add one small project, GitHub repo, coursework artifact, or presentation proof next.",
      cta: "Open Proof Passport",
      href: "/proof-passport",
    };
  }

  if (profile.mainFriction === "Confidence Friction") {
    return {
      title: "Convert one project into a clear interview story.",
      shortLabel: "Practice proof story",
      description: "Your next lift is communication confidence. Write a short problem, action, result summary for your strongest proof item.",
      cta: "Build Proof Story",
      href: "/proof-passport",
    };
  }

  if (profile.mainFriction === "Direction Friction") {
    return {
      title: "Scan one target JD and compare it against your proven skills.",
      shortLabel: "Scan target JD",
      description: "Your proof and target direction may not line up yet. Use JD X-Ray to find which skills matter for your next role.",
      cta: "Scan a JD",
      href: "/jd-xray",
    };
  }

  return {
    title: "Scan a high-fit internship and check its company trust signal.",
    shortLabel: "Check internship fit",
    description: "You have a usable readiness base. Your next step is checking whether the internship is worth applying for.",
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
      detail: profile.blockers.includes("I cannot explain my projects well.") ? "Project explanation needs practice." : "No major communication blocker selected.",
    },
    {
      label: "Confidence Friction",
      level: profile.blockers.includes("I lack confidence.") ? "High" : "Low",
      detail: profile.blockers.includes("I lack confidence.") ? "Confidence is the selected blocker." : "Confidence blocker not selected.",
    },
    {
      label: "Direction Friction",
      level: profile.mainFriction === "Direction Friction" || profile.blockers.includes("My direction is unclear.") ? "High" : "Low",
      detail: profile.mainFriction === "Direction Friction" || profile.blockers.includes("My direction is unclear.") ? "Target direction should be clarified against proof." : `${profile.targetDirection} is the current direction.`,
    },
    {
      label: "Location / Time Friction",
      level: profile.blockers.includes("Location or timing is difficult.") ? "Medium" : "Low",
      detail: profile.blockers.includes("Location or timing is difficult.") ? "Location or schedule constraints may affect applications." : "No location or timing blocker selected.",
    },
  ] satisfies Array<{ label: string; level: FrictionLevel; detail: string }>;
}

function getLastScannedJDScore(profile: GeneratedCareerDNA) {
  if (profile.targetDirection === "Data" || profile.targetDirection === "AI") {
    return { score: 72, detail: "Mock JD X-Ray: good learning value, clarify mentorship." };
  }
  if (profile.targetDirection === "Software" || profile.targetDirection === "Cybersecurity") {
    return { score: 68, detail: "Mock JD X-Ray: useful scope, should clarify support and tools." };
  }
  return { score: 64, detail: "Mock JD X-Ray: role scope needs clarification." };
}

function getCompanyTrustSignal(level: ReadinessLevel) {
  if (level === "Strong Intern Candidate" || level === "High-Trust Verified Talent") {
    return { label: "Healthy, simulated", detail: "Mock trust signal shows clear internship scope and transparent stipend." };
  }
  if (level === "Intern-Ready, Conditional") {
    return { label: "Moderate, should clarify", detail: "Mock trust signal suggests asking about mentorship, stipend, and reporting line." };
  }
  return { label: "Needs clarification", detail: "Mock trust signal is incomplete; ask more questions before applying." };
}
