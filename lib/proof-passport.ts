import {
  CAREER_DNA_STORAGE_KEY,
  declaredSkills,
  type DeclaredSkill,
  type EvidenceOption,
  type GeneratedCareerDNA,
} from "@/lib/career-dna";

export const PROOF_PASSPORT_STORAGE_KEY = "proofpath.proof-passport.v1";

export type ProofStatus = "Claimed" | "Partially Proven" | "Proven" | "Strongly Proven" | "Missing";
export type ProofFreshness = "Fresh" | "Active" | "Fading" | "Stale" | "Unproven";

export type PassportSkill = {
  skill: DeclaredSkill;
  status: ProofStatus;
  evidence: string;
  level: string;
  freshness: ProofFreshness;
  lastUpdated: string | null;
  score: number;
  claimed: boolean;
};

export type SkillChallenge = {
  id: string;
  title: string;
  targetSkill: DeclaredSkill;
  estimatedTime: string;
  taskDescription: string;
  baseScore: number;
  strengths: string[];
  weakness: string;
  level: string;
};

export type SkillFingerprintResult = {
  id: string;
  challengeId: string;
  title: string;
  targetSkill: DeclaredSkill;
  score: number;
  demonstratedStrengths: string[];
  weakness: string;
  level: string;
  submittedText: string;
  submittedAt: string;
};

export type StoredProofPassport = {
  fingerprints: SkillFingerprintResult[];
};

export const skillChallenges: SkillChallenge[] = [
  {
    id: "python-data-cleaning",
    title: "Python Data Cleaning Challenge",
    targetSkill: "Python",
    estimatedTime: "25 min",
    taskDescription:
      "Describe how you would clean a messy internship dataset with missing values, duplicates, inconsistent dates, and invalid categories.",
    baseScore: 80,
    strengths: ["Data cleaning plan", "Python logic", "Quality checks"],
    weakness: "Edge-case handling can be more specific",
    level: "Intern-ready for basic data cleaning tasks",
  },
  {
    id: "sql-insight",
    title: "SQL Insight Challenge",
    targetSkill: "SQL",
    estimatedTime: "20 min",
    taskDescription:
      "Write a short SQL approach for finding the top three internship sources by interview conversion rate, then explain the business insight.",
    baseScore: 78,
    strengths: ["Query logic", "Data filtering", "Basic insight explanation"],
    weakness: "Join logic needs improvement",
    level: "Intern-ready for basic data analyst tasks",
  },
  {
    id: "frontend-ui-debugging",
    title: "Frontend UI Debugging Challenge",
    targetSkill: "React",
    estimatedTime: "30 min",
    taskDescription:
      "Explain how you would debug a dashboard card that looks correct on desktop but overflows on mobile screens.",
    baseScore: 76,
    strengths: ["Responsive reasoning", "Component debugging", "UI state awareness"],
    weakness: "Accessibility checks should be mentioned earlier",
    level: "Intern-ready for supervised frontend debugging",
  },
  {
    id: "backend-api-design",
    title: "Backend API Design Challenge",
    targetSkill: "Backend API",
    estimatedTime: "30 min",
    taskDescription:
      "Design a simple API shape for saving a student's proof item, including fields, validation, and likely error states.",
    baseScore: 74,
    strengths: ["Endpoint structure", "Validation thinking", "Error handling"],
    weakness: "Authentication and rate limits need more detail",
    level: "Foundation-ready for junior API design tasks",
  },
  {
    id: "project-explanation",
    title: "Project Explanation Challenge",
    targetSkill: "Communication",
    estimatedTime: "15 min",
    taskDescription:
      "Explain one project using a problem, action, result structure so a recruiter can understand your contribution quickly.",
    baseScore: 82,
    strengths: ["Clear project framing", "Outcome explanation", "Career storytelling"],
    weakness: "Impact metrics could be sharper",
    level: "Strong enough for internship screening conversations",
  },
];

const demoPassportRows: PassportSkill[] = [
  createSkillRow("Python", true, "Project", "Proven", "Intern-ready", "2026-05-20", 82),
  createSkillRow("SQL", true, "Coursework", "Partially Proven", "Foundation", "2025-10-10", 64),
  createSkillRow("React", true, "GitHub repo", "Proven", "Intern-ready", "2026-02-10", 76),
  createSkillRow("Backend API", true, "No evidence yet", "Claimed", "Unproven", null, 0),
  createSkillRow("Communication", true, "Presentation", "Partially Proven", "Foundation", "2026-04-12", 68),
];

export function buildPassportRows(profile: GeneratedCareerDNA | null, fingerprints: SkillFingerprintResult[]): PassportSkill[] {
  const baseRows = profile ? rowsFromProfile(profile) : demoPassportRows;
  const rowsBySkill = new Map<DeclaredSkill, PassportSkill>();

  for (const skill of declaredSkills) {
    rowsBySkill.set(skill, createSkillRow(skill, false, "No evidence yet", "Missing", "Unproven", null, 0));
  }

  for (const row of baseRows) {
    rowsBySkill.set(row.skill, row);
  }

  for (const fingerprint of fingerprints) {
    const existing = rowsBySkill.get(fingerprint.targetSkill);
    rowsBySkill.set(
      fingerprint.targetSkill,
      createSkillRow(
        fingerprint.targetSkill,
        true,
        `${fingerprint.title} submission`,
        statusFromScore(fingerprint.score),
        fingerprint.level,
        fingerprint.submittedAt,
        fingerprint.score,
        existing?.evidence,
      ),
    );
  }

  return Array.from(rowsBySkill.values());
}

export function generateSkillFingerprint(challenge: SkillChallenge, submittedText: string): SkillFingerprintResult {
  const normalizedText = submittedText.trim().toLowerCase();
  const lengthBonus = Math.min(Math.floor(normalizedText.length / 80), 8);
  const detailBonus = ["because", "data", "user", "test", "validate", "result", "impact", "error"].reduce(
    (bonus, keyword) => bonus + (normalizedText.includes(keyword) ? 1 : 0),
    0,
  );
  const score = Math.min(96, challenge.baseScore + lengthBonus + detailBonus);

  return {
    id: `${challenge.id}-${Date.now()}`,
    challengeId: challenge.id,
    title: challenge.title,
    targetSkill: challenge.targetSkill,
    score,
    demonstratedStrengths: challenge.strengths,
    weakness: challenge.weakness,
    level: challenge.level,
    submittedText,
    submittedAt: new Date().toISOString(),
  };
}

export function getFreshness(lastUpdated: string | null): ProofFreshness {
  if (!lastUpdated) return "Unproven";

  const updatedAt = new Date(lastUpdated).getTime();
  if (Number.isNaN(updatedAt)) return "Unproven";

  const ageInDays = (Date.now() - updatedAt) / (1000 * 60 * 60 * 24);
  if (ageInDays < 31) return "Fresh";
  if (ageInDays < 92) return "Active";
  if (ageInDays < 183) return "Fading";
  return "Stale";
}

export function loadStoredPassport(): StoredProofPassport {
  if (typeof window === "undefined") return { fingerprints: [] };

  const rawPassport = window.localStorage.getItem(PROOF_PASSPORT_STORAGE_KEY);
  if (!rawPassport) return { fingerprints: [] };

  try {
    const parsed = JSON.parse(rawPassport) as StoredProofPassport;
    return { fingerprints: parsed.fingerprints ?? [] };
  } catch {
    return { fingerprints: [] };
  }
}

export function loadStoredCareerDNA(): GeneratedCareerDNA | null {
  if (typeof window === "undefined") return null;

  const rawProfile = window.localStorage.getItem(CAREER_DNA_STORAGE_KEY);
  if (!rawProfile) return null;

  try {
    return JSON.parse(rawProfile) as GeneratedCareerDNA;
  } catch {
    return null;
  }
}

export function saveStoredPassport(passport: StoredProofPassport) {
  window.localStorage.setItem(PROOF_PASSPORT_STORAGE_KEY, JSON.stringify(passport));
}

function rowsFromProfile(profile: GeneratedCareerDNA): PassportSkill[] {
  return profile.selectedSkills.map((skill) => {
    const hasEvidence = skill.evidence !== "No evidence yet";
    return createSkillRow(
      skill.name,
      true,
      skill.evidence,
      hasEvidence ? "Partially Proven" : "Claimed",
      hasEvidence ? "Foundation" : "Unproven",
      hasEvidence ? profile.generatedAt : null,
      hasEvidence ? 62 : 0,
    );
  });
}

function createSkillRow(
  skill: DeclaredSkill,
  claimed: boolean,
  evidence: EvidenceOption | string,
  status: ProofStatus,
  level: string,
  lastUpdated: string | null,
  score: number,
  previousEvidence?: string,
): PassportSkill {
  const evidenceLabel =
    evidence === "No evidence yet" && previousEvidence && previousEvidence !== "No evidence yet"
      ? `${previousEvidence} + challenge`
      : evidence;

  return {
    skill,
    status,
    evidence: evidenceLabel,
    level,
    freshness: getFreshness(lastUpdated),
    lastUpdated,
    score,
    claimed,
  };
}

function statusFromScore(score: number): ProofStatus {
  if (score >= 88) return "Strongly Proven";
  if (score >= 72) return "Proven";
  if (score >= 50) return "Partially Proven";
  return "Claimed";
}
