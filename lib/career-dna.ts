import { getScoreBand } from "@/lib/scoring";
import type { ProofPathScore } from "@/types/proofpath";

export const CAREER_DNA_STORAGE_KEY = "proofpath.career-dna.v1";

export const declaredSkills = [
  "Python",
  "SQL",
  "React",
  "Java",
  "Machine Learning",
  "Data Cleaning",
  "Backend API",
  "Communication",
  "Leadership",
  "GitHub Documentation",
] as const;

export const evidenceOptions = [
  "Project",
  "Coursework",
  "GitHub repo",
  "Certificate",
  "Presentation",
  "No evidence yet",
] as const;

export const careerDirections = ["Software", "Data", "AI", "Cybersecurity", "Product", "Business Analyst"] as const;

export const blockerOptions = [
  "I lack skills.",
  "I have skills but no proof.",
  "I cannot explain my projects well.",
  "I lack confidence.",
  "My direction is unclear.",
  "Location or timing is difficult.",
] as const;

export const workstyleQuestions = [
  {
    id: "vagueTasks",
    question: "Can you handle vague tasks?",
    lowLabel: "Need clarity",
    highLabel: "Comfortable",
  },
  {
    id: "debugAlone",
    question: "Can you debug alone for a long time?",
    lowLabel: "Prefer help",
    highLabel: "Persistent",
  },
  {
    id: "stepByStep",
    question: "Do you need clear step-by-step instructions?",
    lowLabel: "Flexible",
    highLabel: "Need structure",
  },
  {
    id: "communicateOften",
    question: "Can you communicate frequently with different people?",
    lowLabel: "Prefer focus",
    highLabel: "Very social",
  },
  {
    id: "repetitiveTasks",
    question: "Can you tolerate repetitive tasks?",
    lowLabel: "Low tolerance",
    highLabel: "High tolerance",
  },
  {
    id: "fastChange",
    question: "Can you handle fast-changing priorities?",
    lowLabel: "Need stability",
    highLabel: "Adapt quickly",
  },
] as const;

export type DeclaredSkill = (typeof declaredSkills)[number];
export type EvidenceOption = (typeof evidenceOptions)[number];
export type CareerDirection = (typeof careerDirections)[number];
export type BlockerOption = (typeof blockerOptions)[number];
export type WorkstyleQuestionId = (typeof workstyleQuestions)[number]["id"];

export type EvidenceBySkill = Partial<Record<DeclaredSkill, EvidenceOption>>;
export type WorkstyleAnswers = Record<WorkstyleQuestionId, number>;

export type CareerDNAInput = {
  selectedSkills: DeclaredSkill[];
  evidenceBySkill: EvidenceBySkill;
  workstyleAnswers: WorkstyleAnswers;
  targetDirection: CareerDirection;
  blockers: BlockerOption[];
};

export type GeneratedCareerDNA = {
  currentIdentity: string;
  workstyleType: string;
  mainFriction: "Evidence Friction" | "Direction Friction" | "Confidence Friction" | "Low Friction";
  strongestSignal: string;
  suggestedRoles: string[];
  score: ProofPathScore;
  selectedSkills: Array<{
    name: DeclaredSkill;
    status: "Claimed";
    evidence: EvidenceOption;
  }>;
  targetDirection: CareerDirection;
  blockers: BlockerOption[];
  generatedAt: string;
};

const dataSkills = new Set<DeclaredSkill>(["Python", "SQL", "Machine Learning", "Data Cleaning"]);
const softwareSkills = new Set<DeclaredSkill>(["Python", "React", "Java", "Backend API", "GitHub Documentation"]);
const directionSkillMap: Record<CareerDirection, Set<DeclaredSkill>> = {
  Software: new Set(["Python", "React", "Java", "Backend API", "GitHub Documentation"]),
  Data: new Set(["Python", "SQL", "Data Cleaning"]),
  AI: new Set(["Python", "Machine Learning", "Data Cleaning"]),
  Cybersecurity: new Set(["Python", "Backend API", "GitHub Documentation"]),
  Product: new Set(["Communication", "Leadership", "GitHub Documentation"]),
  "Business Analyst": new Set(["SQL", "Data Cleaning", "Communication", "Leadership"]),
};

function hasEvidence(evidence?: EvidenceOption) {
  return Boolean(evidence && evidence !== "No evidence yet");
}

function countProofFor(skills: DeclaredSkill[], evidenceBySkill: EvidenceBySkill, skillSet: Set<DeclaredSkill>) {
  return skills.filter((skill) => skillSet.has(skill) && hasEvidence(evidenceBySkill[skill])).length;
}

function getWorkstyleType(answers: WorkstyleAnswers) {
  const highAmbiguityDiscomfort = answers.vagueTasks <= 2 && answers.stepByStep >= 4;
  const highCommunication = answers.communicateOften >= 4;
  const highAdaptability = answers.fastChange >= 4 && answers.vagueTasks >= 4;
  const highSoloDebug = answers.debugAlone >= 4;

  if (highAmbiguityDiscomfort) return "Structured Technical Builder";
  if (highAdaptability && highCommunication) return "Cross-Functional Adapter";
  if (highSoloDebug) return "Independent Problem Solver";
  if (highCommunication) return "Collaborative Communicator";
  return "Guided Builder";
}

function getCurrentIdentity(dataProofCount: number, softwareProofCount: number, workstyleType: string) {
  if (workstyleType === "Structured Technical Builder") return "Structured Technical Builder";
  if (dataProofCount > 0 && softwareProofCount > 0) return "Data + Software Hybrid";
  if (dataProofCount > 0) return "Data + Software Hybrid";
  if (softwareProofCount > 0) return "Technical Builder";
  return "Emerging Career Explorer";
}

function getSuggestedRoles(identity: string, targetDirection: CareerDirection) {
  if (identity === "Data + Software Hybrid") {
    return ["Data Analyst Intern", "Analytics Engineer Intern", "Product Analyst Intern"];
  }

  if (identity === "Technical Builder") {
    return ["Frontend Developer Intern", "Backend API Intern", "Software Engineer Intern"];
  }

  if (identity === "Structured Technical Builder") {
    return ["QA Analyst Intern", "Technical Support Engineer Intern", "Junior Backend Intern"];
  }

  const fallbackRoles: Record<CareerDirection, string[]> = {
    Software: ["Software Intern", "Frontend Developer Intern", "QA Intern"],
    Data: ["Data Analyst Intern", "Reporting Intern", "Business Intelligence Intern"],
    AI: ["AI Project Intern", "Machine Learning Intern", "Data Preparation Intern"],
    Cybersecurity: ["Security Analyst Intern", "IT Risk Intern", "Technical Support Intern"],
    Product: ["Product Intern", "Product Operations Intern", "UX Research Intern"],
    "Business Analyst": ["Business Analyst Intern", "Operations Analyst Intern", "Strategy Intern"],
  };

  return fallbackRoles[targetDirection];
}

export function generateCareerDNA(input: CareerDNAInput): GeneratedCareerDNA {
  const skillsWithEvidence = input.selectedSkills.filter((skill) => hasEvidence(input.evidenceBySkill[skill]));
  const noEvidenceCount = input.selectedSkills.length - skillsWithEvidence.length;
  const dataProofCount = countProofFor(input.selectedSkills, input.evidenceBySkill, dataSkills);
  const softwareProofCount = countProofFor(input.selectedSkills, input.evidenceBySkill, softwareSkills);
  const targetProofCount = countProofFor(input.selectedSkills, input.evidenceBySkill, directionSkillMap[input.targetDirection]);

  const workstyleType = getWorkstyleType(input.workstyleAnswers);
  const currentIdentity = getCurrentIdentity(dataProofCount, softwareProofCount, workstyleType);
  const manySkillsNoEvidence = input.selectedSkills.length >= 3 && noEvidenceCount >= Math.ceil(input.selectedSkills.length / 2);
  const directionMismatch = skillsWithEvidence.length > 0 && targetProofCount === 0;
  const lowConfidence = input.blockers.includes("I lack confidence.");

  const mainFriction = lowConfidence
    ? "Confidence Friction"
    : manySkillsNoEvidence
      ? "Evidence Friction"
      : directionMismatch
        ? "Direction Friction"
        : "Low Friction";

  const strongestSignal =
    skillsWithEvidence.length > 0
      ? `${skillsWithEvidence[0]} proof via ${input.evidenceBySkill[skillsWithEvidence[0]]}`
      : "Skill claims are ready, but proof evidence is still missing";

  const evidenceRatio = input.selectedSkills.length === 0 ? 0 : skillsWithEvidence.length / input.selectedSkills.length;
  const careerDNAScore = Math.round(50 + Math.min(input.selectedSkills.length, 8) * 3 + (targetProofCount > 0 ? 12 : 0));
  const proofStrengthScore = Math.round(35 + evidenceRatio * 45 + Math.min(skillsWithEvidence.length, 4) * 4);
  const workstyleScore = Math.round(
    (input.workstyleAnswers.vagueTasks +
      input.workstyleAnswers.debugAlone +
      (6 - input.workstyleAnswers.stepByStep) +
      input.workstyleAnswers.communicateOften +
      input.workstyleAnswers.repetitiveTasks +
      input.workstyleAnswers.fastChange) *
      3,
  );
  const jdReadinessScore = Math.max(35, Math.min(92, workstyleScore + (directionMismatch ? -8 : 8)));
  const trustAwarenessScore = input.blockers.includes("Location or timing is difficult.") ? 72 : 66;
  const penalty = mainFriction === "Low Friction" ? 0 : mainFriction === "Confidence Friction" ? 8 : 6;
  const overallScore = Math.max(
    35,
    Math.min(95, Math.round((careerDNAScore + proofStrengthScore + jdReadinessScore + trustAwarenessScore) / 4) - penalty),
  );

  return {
    currentIdentity,
    workstyleType,
    mainFriction,
    strongestSignal,
    suggestedRoles: getSuggestedRoles(currentIdentity, input.targetDirection),
    score: {
      studentId: "local-student",
      careerDNAScore,
      proofStrengthScore,
      jdReadinessScore,
      trustAwarenessScore,
      overallScore,
      band: getScoreBand(overallScore),
      explanation: [
        `${skillsWithEvidence.length} of ${input.selectedSkills.length} claimed skills include evidence.`,
        `${mainFriction} is the main blocker to address next.`,
        `${input.targetDirection} is the selected career direction.`,
      ],
    },
    selectedSkills: input.selectedSkills.map((skill) => ({
      name: skill,
      status: "Claimed",
      evidence: input.evidenceBySkill[skill] ?? "No evidence yet",
    })),
    targetDirection: input.targetDirection,
    blockers: input.blockers,
    generatedAt: new Date().toISOString(),
  };
}
