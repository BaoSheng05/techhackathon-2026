import { clampScore, getReadinessLevel, type ReadinessLevel } from "@/lib/scoring";

export type TheaterTone = "proof" | "trust" | "decision" | "risk";

export type DecisionTheaterScenario = {
  id: string;
  studentName: string;
  identity: string;
  targetRole: string;
  companyName: string;
  oneLineContext: string;
  proofSignals: string[];
  riskSignals: string[];
  clarifyQuestions: string[];
  baseScore: number;
  scoreDeltas: {
    careerDNA: number;
    proofPassport: number;
    jdXray: number;
    companyTrust: number;
    valueMatrix: number;
  };
  recommendation: "Apply Now" | "Repair First" | "Clarify First" | "Avoid For Now";
  nextAction: string;
};

export type TheaterStep = {
  id: keyof DecisionTheaterScenario["scoreDeltas"];
  module: string;
  label: string;
  tone: TheaterTone;
  delta: number;
  scoreAfterStep: number;
  headline: string;
  detail: string;
};

export type DecisionTheaterStory = {
  scenario: DecisionTheaterScenario;
  finalScore: number;
  readinessLevel: ReadinessLevel;
  steps: TheaterStep[];
  positiveSignalCount: number;
  riskSignalCount: number;
};

export type JudgeModeScene = {
  id: string;
  title: string;
  subtitle: string;
  score: number;
  tone: TheaterTone;
  evidence: string[];
  judgeLine: string;
};

export type JudgeModeStory = {
  title: string;
  tagline: string;
  scenes: JudgeModeScene[];
  finalVerdict: string;
  finalScore: number;
  demoScript: string[];
};

export type MomentumMissionInput = {
  claimedSkillsCount: number;
  provenSkillsCount: number;
  hasRecentEvidence: boolean;
  workstyleMatchesTargetRole: boolean;
  biggestFriction: string;
  score: number;
};

export type MomentumMission = {
  id: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  estimatedScoreLift: number;
  signal: "Proof" | "Clarity" | "Trust" | "Confidence";
};

export type MomentumPlan = {
  missions: MomentumMission[];
  totalPotentialLift: number;
  momentumScore: number;
  headline: string;
};

export const decisionTheaterScenarios: DecisionTheaterScenario[] = [
  {
    id: "amira-analytics",
    studentName: "Amira Tan",
    identity: "Data + Product Analyst",
    targetRole: "Data Analyst Intern",
    companyName: "NovaGrid Analytics",
    oneLineContext: "Strong dashboard proof meets a clear analytics internship with transparent stipend signals.",
    proofSignals: [
      "Retail dashboard proof maps to the role's dashboarding requirement.",
      "Recent project evidence gives the student a concrete interview story.",
      "Career DNA points toward analyst work, not a random application sprint.",
    ],
    riskSignals: ["Dataset ownership is still worth clarifying before accepting."],
    clarifyQuestions: [
      "Which dashboards will the intern own in the first 30 days?",
      "Who reviews weekly analysis and gives feedback?",
      "What data access boundaries should the intern understand?",
    ],
    baseScore: 45,
    scoreDeltas: {
      careerDNA: 8,
      proofPassport: 14,
      jdXray: 10,
      companyTrust: 6,
      valueMatrix: 4,
    },
    recommendation: "Apply Now",
    nextAction: "Apply with two proof stories: dashboard insight and data-cleaning decision.",
  },
  {
    id: "hariz-operations",
    studentName: "Hariz Lim",
    identity: "Product Engineer",
    targetRole: "Operations Intern",
    companyName: "Orbit Commerce Studio",
    oneLineContext: "A technical student is considering a broad operations role with some unclear work boundaries.",
    proofSignals: [
      "Frontend and API proof show strong builder energy.",
      "Product thinking can transfer into workflow mapping.",
      "A short operations micro-proof would reduce the proof gap.",
    ],
    riskSignals: [
      "Broad responsibilities may create role overload.",
      "Overtime and reporting expectations should be clarified.",
      "The role does not fully match the student's strongest proof.",
    ],
    clarifyQuestions: [
      "What percentage of the week is operations versus admin support?",
      "Who is the reporting manager and how often are check-ins?",
      "What portfolio artifact can the intern produce by week four?",
    ],
    baseScore: 46,
    scoreDeltas: {
      careerDNA: 6,
      proofPassport: 10,
      jdXray: -8,
      companyTrust: 3,
      valueMatrix: -4,
    },
    recommendation: "Repair First",
    nextAction: "Complete one operations workflow micro-proof, then ask for clearer first-month deliverables.",
  },
  {
    id: "mei-business",
    studentName: "Mei Kaur",
    identity: "UX Research + Career Communication",
    targetRole: "Business Intern",
    companyName: "Summit Talent Labs",
    oneLineContext: "A communication-focused student sees a role with learning potential but vague mixed duties.",
    proofSignals: [
      "Interview synthesis proof supports research-heavy work.",
      "Campaign writing proof can support stakeholder communication.",
      "Career DNA suggests a stronger fit if the role has real user research scope.",
    ],
    riskSignals: [
      "Many unrelated duties appear in one internship description.",
      "Training structure is not clear enough yet.",
      "Compensation and success metrics need verification in the MVP scenario.",
    ],
    clarifyQuestions: [
      "Which team owns this internship and who mentors the student?",
      "What are the first two deliverables after 30 days?",
      "How much of the work is research versus admin or hiring support?",
    ],
    baseScore: 44,
    scoreDeltas: {
      careerDNA: 8,
      proofPassport: 12,
      jdXray: -12,
      companyTrust: -6,
      valueMatrix: 4,
    },
    recommendation: "Clarify First",
    nextAction: "Ask the employer for mentorship, stipend, scope, and first-month deliverables before applying.",
  },
];

export const judgeModeStory: JudgeModeStory = {
  title: "Judge Mode",
  tagline: "One click. One student journey. One trust-and-proof decision.",
  finalScore: 87,
  finalVerdict: "ProofPath recommends Apply Now, with one clarification question before accepting.",
  demoScript: [
    "Start with Career DNA to anchor the student's direction before any job decision.",
    "Show that claimed skills only become valuable when Proof Passport evidence exists.",
    "Paste or select a JD and let JD X-Ray translate vague wording into risk signals.",
    "Open Company Trust DNA to compare simulated trust and ghost-job signals.",
    "Finish with the Internship Value Matrix and ProofPath Score Dashboard for the final recommendation.",
  ],
  scenes: [
    {
      id: "student-input",
      title: "Student Input",
      subtitle: "Amira starts as a Data + Product Analyst candidate.",
      score: 53,
      tone: "proof",
      evidence: ["Career direction: Data", "Workstyle: Independent Problem Solver", "Blocker: Evidence Friction"],
      judgeLine: "The system reduces choice overload before scoring anything.",
    },
    {
      id: "proof-passport",
      title: "Proof Passport",
      subtitle: "Claimed skills become proof-backed signals.",
      score: 67,
      tone: "proof",
      evidence: ["Python proof via project", "SQL coursework signal", "React coursework signal"],
      judgeLine: "ProofPath does not reward resume claims equally; proof changes the score.",
    },
    {
      id: "jd-risk",
      title: "JD X-Ray",
      subtitle: "The internship description is translated into clarity and risk signals.",
      score: 77,
      tone: "decision",
      evidence: ["Clear analytics scope", "Transparent stipend", "Dataset ownership should clarify"],
      judgeLine: "The student sees what to ask, not a scary legal accusation.",
    },
    {
      id: "trust-layer",
      title: "Company Trust DNA",
      subtitle: "Mock company signals are checked before the student commits.",
      score: 83,
      tone: "trust",
      evidence: ["Simulated active profile", "Clear mentorship description", "Low ghost-job risk signal"],
      judgeLine: "This stays demo-safe: simulated trust signals, no official registry claim.",
    },
    {
      id: "value-matrix",
      title: "Internship Value Matrix",
      subtitle: "Learning value is compared against survival difficulty.",
      score: 87,
      tone: "decision",
      evidence: ["High learning value", "Manageable difficulty", "Portfolio artifact likely"],
      judgeLine: "The decision becomes visual, explainable, and hard to forget.",
    },
    {
      id: "verdict",
      title: "Final Recommendation",
      subtitle: "Apply Now, but clarify data ownership and weekly feedback.",
      score: 87,
      tone: "trust",
      evidence: ["Final score: 87", "Readiness: Strong Intern Candidate", "Next action: Apply with two proof stories"],
      judgeLine: "This is the moment judges remember: career decision support, not another job portal.",
    },
  ],
};

export function buildDecisionTheaterStory(scenario: DecisionTheaterScenario): DecisionTheaterStory {
  let runningScore = scenario.baseScore;
  const steps: TheaterStep[] = [
    {
      id: "careerDNA",
      module: "Career DNA",
      label: "Direction lock",
      tone: "proof",
      delta: scenario.scoreDeltas.careerDNA,
      scoreAfterStep: 0,
      headline: `${scenario.identity} is the student's current career direction.`,
      detail: "The system starts by reducing choice overload: it anchors the decision to a target direction before scoring the role.",
    },
    {
      id: "proofPassport",
      module: "Proof Passport",
      label: "Evidence check",
      tone: "proof",
      delta: scenario.scoreDeltas.proofPassport,
      scoreAfterStep: 0,
      headline: "Claimed skills become stronger only when proof exists.",
      detail: scenario.proofSignals[0] ?? "Proof signals are mapped to required skills using simulated MVP data.",
    },
    {
      id: "jdXray",
      module: "JD X-Ray",
      label: "Risk scan",
      tone: scenario.scoreDeltas.jdXray >= 0 ? "decision" : "risk",
      delta: scenario.scoreDeltas.jdXray,
      scoreAfterStep: 0,
      headline: scenario.scoreDeltas.jdXray >= 0 ? "The job description gives useful clarity." : "The job description contains possible red flags.",
      detail: scenario.riskSignals[0] ?? "No major risk signal is shown in this simulated scenario.",
    },
    {
      id: "companyTrust",
      module: "Company Trust DNA",
      label: "Trust layer",
      tone: scenario.scoreDeltas.companyTrust >= 0 ? "trust" : "risk",
      delta: scenario.scoreDeltas.companyTrust,
      scoreAfterStep: 0,
      headline: scenario.scoreDeltas.companyTrust >= 0 ? "Mock trust signals support the decision." : "Trust signals need clarification.",
      detail: "This remains simulated verification only; the MVP does not claim official company or government verification.",
    },
    {
      id: "valueMatrix",
      module: "Value Matrix",
      label: "Decision fit",
      tone: "decision",
      delta: scenario.scoreDeltas.valueMatrix,
      scoreAfterStep: 0,
      headline: `Recommendation: ${scenario.recommendation}.`,
      detail: scenario.nextAction,
    },
  ];

  const stepsWithScores = steps.map((step) => {
    runningScore = clampScore(runningScore + step.delta);
    return { ...step, scoreAfterStep: runningScore };
  });

  return {
    scenario,
    finalScore: runningScore,
    readinessLevel: getReadinessLevel(runningScore),
    steps: stepsWithScores,
    positiveSignalCount: scenario.proofSignals.length,
    riskSignalCount: scenario.riskSignals.length,
  };
}

export function buildMomentumPlan(input: MomentumMissionInput): MomentumPlan {
  const missions: MomentumMission[] = [];
  const missingProofCount = Math.max(0, input.claimedSkillsCount - input.provenSkillsCount);

  if (missingProofCount > 0 || input.biggestFriction === "Evidence Friction") {
    missions.push({
      id: "add-micro-proof",
      title: "Add one micro-proof",
      description: "Turn the highest-value claimed skill into visible evidence before applying.",
      href: "/proof-passport",
      cta: "Open Proof Passport",
      estimatedScoreLift: missingProofCount >= 2 ? 9 : 6,
      signal: "Proof",
    });
  }

  if (!input.hasRecentEvidence) {
    missions.push({
      id: "refresh-proof",
      title: "Refresh fading proof",
      description: "Update one older artifact so the dashboard can treat it as recent evidence.",
      href: "/proof-passport",
      cta: "Refresh Evidence",
      estimatedScoreLift: 6,
      signal: "Proof",
    });
  }

  if (!input.workstyleMatchesTargetRole) {
    missions.push({
      id: "scan-target-jd",
      title: "Scan a target JD",
      description: "Use JD X-Ray to check whether the role actually matches the student's workstyle.",
      href: "/jd-xray",
      cta: "Scan JD",
      estimatedScoreLift: 5,
      signal: "Clarity",
    });
  }

  if (input.biggestFriction === "Confidence Friction") {
    missions.push({
      id: "proof-story",
      title: "Build a proof story",
      description: "Convert one project into a short problem, action, result narrative.",
      href: "/proof-passport",
      cta: "Build Story",
      estimatedScoreLift: 5,
      signal: "Confidence",
    });
  }

  missions.push({
    id: "trust-check",
    title: "Clarify trust signals",
    description: "Review company trust signals and prepare questions about scope, stipend, and supervision.",
    href: "/company-trust",
    cta: "Check Trust DNA",
    estimatedScoreLift: input.score >= 75 ? 3 : 4,
    signal: "Trust",
  });

  const topMissions = missions
    .sort((first, second) => second.estimatedScoreLift - first.estimatedScoreLift)
    .slice(0, 3);
  const totalPotentialLift = topMissions.reduce((total, mission) => total + mission.estimatedScoreLift, 0);
  const momentumScore = clampScore(input.score + totalPotentialLift);

  return {
    missions: topMissions,
    totalPotentialLift,
    momentumScore,
    headline: getMomentumHeadline(input.score, momentumScore),
  };
}

function getMomentumHeadline(score: number, momentumScore: number) {
  if (momentumScore >= 80 && score < 80) return "One focused sprint can move this student into a stronger candidate band.";
  if (momentumScore >= 70) return "The next actions create a visible readiness lift without adding busywork.";
  return "Small proof repairs can quickly make the profile easier to trust.";
}
