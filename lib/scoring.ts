import type { Evidence, ProofPathScore, ScoreBand } from "@/types/proofpath";

export type ReadinessLevel =
  | "Not Ready"
  | "Foundation Ready"
  | "Intern-Ready, Conditional"
  | "Strong Intern Candidate"
  | "High-Trust Verified Talent";

export type DashboardScoreInput = {
  provenSkillsCount: number;
  hasRecentEvidence: boolean;
  workstyleMatchesTargetRole: boolean;
  biggestFriction: string;
  hasAnyProofEvidence: boolean;
};

export type DashboardScoreResult = {
  score: number;
  readinessLevel: ReadinessLevel;
  breakdown: string[];
};

export function getScoreBand(score: number): ScoreBand {
  if (score >= 90) return "excellent";
  if (score >= 80) return "strong";
  if (score >= 65) return "promising";
  return "emerging";
}

export function getReadinessLevel(score: number): ReadinessLevel {
  if (score >= 90) return "High-Trust Verified Talent";
  if (score >= 75) return "Strong Intern Candidate";
  if (score >= 60) return "Intern-Ready, Conditional";
  if (score >= 40) return "Foundation Ready";
  return "Not Ready";
}

export function clampScore(score: number) {
  return Math.max(0, Math.min(100, score));
}

export function averageScore(scores: number[]): number {
  if (scores.length === 0) return 0;
  return Math.round(scores.reduce((total, score) => total + score, 0) / scores.length);
}

export function calculateProofStrength(evidence: Evidence[]): number {
  return averageScore(evidence.map((item) => item.confidenceScore));
}

export function calculateOverallProofPathScore(
  score: Omit<ProofPathScore, "overallScore" | "band">,
): Pick<ProofPathScore, "overallScore" | "band"> {
  const overallScore = averageScore([
    score.careerDNAScore,
    score.proofStrengthScore,
    score.jdReadinessScore,
    score.trustAwarenessScore,
  ]);

  return {
    overallScore,
    band: getScoreBand(overallScore),
  };
}

export function calculateDashboardProofPathScore(input: DashboardScoreInput): DashboardScoreResult {
  const breakdown = ["Base score: +40"];
  let score = 40;

  const provenSkillBonus = Math.min(input.provenSkillsCount * 5, 25);
  score += provenSkillBonus;
  breakdown.push(`Proven skills: +${provenSkillBonus}`);

  if (input.hasRecentEvidence) {
    score += 10;
    breakdown.push("Recent evidence: +10");
  }

  if (input.workstyleMatchesTargetRole) {
    score += 10;
    breakdown.push("Workstyle matches target role: +10");
  }

  if (input.biggestFriction === "Evidence Friction") {
    score -= 10;
    breakdown.push("Evidence friction: -10");
  }

  if (!input.hasAnyProofEvidence) {
    score -= 10;
    breakdown.push("No proof evidence exists: -10");
  }

  const cappedScore = clampScore(score);

  return {
    score: cappedScore,
    readinessLevel: getReadinessLevel(cappedScore),
    breakdown,
  };
}
