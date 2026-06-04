import {
  exploitationSignals,
  kpiSignals,
  learningSignals,
  mentorSignals,
  roleCategoryPatterns,
  salarySignals,
  scamLikeSignals,
  translationPatterns,
  vaguePhrases,
} from "@/lib/jdPatterns";
import type {
  JDXRayResult,
  PatternMatch,
  PositiveSignal,
  RealityTranslation,
  Recommendation,
  RiskLevel,
  RiskSignal,
  RoleCategory,
  RoleOverloadSignal,
  SignalLevel,
} from "@/types/jd";

const defaultQuestions = [
  "Who will directly supervise the intern?",
  "What are the expected deliverables in the first month?",
  "Is the internship paid, and what is the monthly allowance or stipend?",
  "What training or guidance will be provided?",
  "What are the expected working hours and weekend expectations?",
];

export function scanJobDescription(jobDescription: string): JDXRayResult {
  const normalizedDescription = normalize(jobDescription);
  const vagueMatches = findMatches(jobDescription, vaguePhrases);
  const salaryMatches = findMatches(jobDescription, salarySignals);
  const mentorMatches = findMatches(jobDescription, mentorSignals);
  const kpiMatches = findMatches(jobDescription, kpiSignals);
  const scamMatches = findMatches(jobDescription, scamLikeSignals);
  const exploitationMatches = findMatches(jobDescription, exploitationSignals);
  const learningMatches = findMatches(jobDescription, learningSignals);
  const detectedCategories = detectRoleCategories(normalizedDescription);

  const salaryTransparencySignal = buildPositiveSignal(
    salaryMatches,
    "Salary, allowance, or stipend language is visible.",
    "Salary or allowance is not clearly stated.",
  );
  const mentorSignal = buildPositiveSignal(
    mentorMatches,
    "Mentor, supervisor, training, or guidance language is visible.",
    "Mentorship and supervision are not clearly described.",
  );
  const kpiClarity = buildPositiveSignal(
    kpiMatches,
    "Deliverables, outcomes, targets, or expected output are described.",
    "Success measures and deliverables need clarification.",
  );
  const learningValue = buildPositiveSignal(
    learningMatches,
    "The JD contains learning, project, feedback, or portfolio signals.",
    "Learning value is not strongly described.",
  );
  const roleOverloadRisk = buildRoleOverloadSignal(detectedCategories);
  const scamLikeSignal = buildRiskSignal(
    scamMatches,
    "Scam-like language is a high risk signal and should be treated carefully.",
    "No strong scam-like phrase was detected by this rule-based scan.",
  );
  const exploitationRisk = buildRiskSignal(
    exploitationMatches,
    "The JD contains possible exploitation risk signals such as unpaid work, overtime, or always-available expectations.",
    "No strong exploitation phrase was detected by this rule-based scan.",
  );

  const jdClarityScore = calculateClarityScore({
    vagueCount: totalCount(vagueMatches),
    salaryTransparencyScore: salaryTransparencySignal.score,
    mentorScore: mentorSignal.score,
    kpiScore: kpiClarity.score,
    learningScore: learningValue.score,
    roleCategoryCount: detectedCategories.length,
    wordCount: normalizedDescription.split(/\s+/).filter(Boolean).length,
  });
  const overallSafetyScore = calculateSafetyScore({
    jdClarityScore,
    scamRiskScore: scamLikeSignal.score,
    exploitationRiskScore: exploitationRisk.score,
    roleOverloadRiskScore: roleOverloadRisk.score,
    salaryScore: salaryTransparencySignal.score,
    mentorScore: mentorSignal.score,
  });
  const realityTranslation = buildRealityTranslations(jobDescription, vagueMatches, detectedCategories);
  const recommendation = getRecommendation(overallSafetyScore, jdClarityScore, scamLikeSignal.score, exploitationRisk.score);

  return {
    overallSafetyScore,
    jdClarityScore,
    salaryTransparencySignal,
    mentorSignal,
    kpiClarity,
    roleOverloadRisk,
    scamLikeSignal,
    exploitationRisk,
    learningValue,
    vagueSignals: vagueMatches,
    realityTranslation,
    questionsToAskEmployer: buildQuestions({
      salaryTransparencySignal,
      mentorSignal,
      kpiClarity,
      roleOverloadRisk,
      scamLikeSignal,
      exploitationRisk,
    }),
    recommendation,
    recommendationReason: getRecommendationReason(recommendation, overallSafetyScore, jdClarityScore),
    scannedAt: new Date().toISOString(),
  };
}

function normalize(input: string) {
  return input.toLowerCase().replace(/\s+/g, " ").trim();
}

function findMatches(input: string, phrases: string[]): PatternMatch[] {
  const normalizedInput = normalize(input);

  return phrases
    .map((phrase) => {
      const normalizedPhrase = normalize(phrase);
      const escapedPhrase = normalizedPhrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const matches = normalizedInput.match(new RegExp(`\\b${escapedPhrase}\\b`, "g"));

      return {
        phrase,
        count: matches?.length ?? 0,
      };
    })
    .filter((match) => match.count > 0);
}

function buildPositiveSignal(matches: PatternMatch[], positiveSummary: string, missingSummary: string): PositiveSignal {
  const score = Math.min(100, matches.length * 35);

  return {
    score,
    level: positiveSignalLevel(score),
    matchedPatterns: matches,
    summary: matches.length > 0 ? positiveSummary : missingSummary,
  };
}

function buildRiskSignal(matches: PatternMatch[], riskSummary: string, lowRiskSummary: string): RiskSignal {
  const score = Math.min(100, totalCount(matches) * 28);

  return {
    score,
    level: riskLevel(score),
    matchedPatterns: matches,
    summary: matches.length > 0 ? riskSummary : lowRiskSummary,
  };
}

function buildRoleOverloadSignal(detectedCategories: RoleCategory[]): RoleOverloadSignal {
  const score = Math.max(0, Math.min(100, (detectedCategories.length - 1) * 24));

  return {
    score,
    level: riskLevel(score),
    matchedPatterns: detectedCategories.map((category) => ({ phrase: category, count: 1 })),
    detectedCategories,
    summary:
      detectedCategories.length >= 4
        ? "The JD crosses many role categories. This is a possible role overload red flag."
        : detectedCategories.length >= 3
          ? "The JD spans several functions. Students should clarify priorities and support."
          : "Role scope appears relatively focused by category count.",
  };
}

function detectRoleCategories(normalizedDescription: string): RoleCategory[] {
  return (Object.keys(roleCategoryPatterns) as RoleCategory[]).filter((category) =>
    roleCategoryPatterns[category].some((pattern) => normalizedDescription.includes(normalize(pattern))),
  );
}

function calculateClarityScore(input: {
  vagueCount: number;
  salaryTransparencyScore: number;
  mentorScore: number;
  kpiScore: number;
  learningScore: number;
  roleCategoryCount: number;
  wordCount: number;
}) {
  let score = 52;

  score += input.salaryTransparencyScore >= 35 ? 10 : -8;
  score += input.mentorScore >= 35 ? 10 : -8;
  score += input.kpiScore >= 35 ? 10 : -7;
  score += input.learningScore >= 35 ? 6 : -4;
  score -= Math.min(input.vagueCount * 6, 18);
  score -= input.roleCategoryCount >= 4 ? 12 : input.roleCategoryCount === 3 ? 6 : 0;
  score += input.wordCount >= 80 ? 6 : -5;

  return clamp(score);
}

function calculateSafetyScore(input: {
  jdClarityScore: number;
  scamRiskScore: number;
  exploitationRiskScore: number;
  roleOverloadRiskScore: number;
  salaryScore: number;
  mentorScore: number;
}) {
  let score = input.jdClarityScore;

  score += input.salaryScore >= 35 ? 7 : -6;
  score += input.mentorScore >= 35 ? 6 : -5;
  score -= Math.round(input.scamRiskScore * 0.5);
  score -= Math.round(input.exploitationRiskScore * 0.42);
  score -= Math.round(input.roleOverloadRiskScore * 0.18);

  return clamp(score);
}

function buildRealityTranslations(input: string, vagueMatches: PatternMatch[], detectedCategories: RoleCategory[]): RealityTranslation[] {
  const normalizedInput = normalize(input);
  const translations = translationPatterns
    .filter((pattern) => normalizedInput.includes(normalize(pattern.phrase)))
    .map((pattern) => ({ phrase: pattern.phrase, translation: pattern.translation }));

  if (vagueMatches.some((match) => normalize(match.phrase) === "fast-paced environment")) {
    translations.push({
      phrase: "Fast-paced environment",
      translation: "Tasks may change quickly and guidance may be limited.",
    });
  }

  if (detectedCategories.length >= 3) {
    translations.push({
      phrase: "Multiple role categories detected",
      translation: "This may indicate role overload across departments.",
    });
  }

  if (normalizedInput.includes("data-driven decision")) {
    translations.push({
      phrase: "Assist in data-driven decision making",
      translation:
        "This may involve cleaning spreadsheets, preparing charts, and summarizing metrics. It may not involve machine learning.",
    });
  }

  return uniqueTranslations(translations);
}

function buildQuestions(input: {
  salaryTransparencySignal: PositiveSignal;
  mentorSignal: PositiveSignal;
  kpiClarity: PositiveSignal;
  roleOverloadRisk: RoleOverloadSignal;
  scamLikeSignal: RiskSignal;
  exploitationRisk: RiskSignal;
}) {
  const questions = [...defaultQuestions];

  if (input.roleOverloadRisk.level !== "Low") {
    questions.push("Which responsibilities are the top priority, and which team owns the intern?");
  }

  if (input.scamLikeSignal.level !== "Low") {
    questions.push("Can communication move from informal channels to an official company email or interview process?");
  }

  if (input.exploitationRisk.level !== "Low") {
    questions.push("Are overtime, weekend work, and after-hours availability expected or optional?");
  }

  if (input.salaryTransparencySignal.level === "Missing") {
    questions.push("Can you confirm the exact monthly stipend or allowance in writing?");
  }

  if (input.mentorSignal.level === "Missing") {
    questions.push("Who provides guidance, and how often will check-ins happen?");
  }

  if (input.kpiClarity.level === "Missing") {
    questions.push("What should a successful intern deliver by month 1 and month 3?");
  }

  return Array.from(new Set(questions)).slice(0, 8);
}

function getRecommendation(
  overallSafetyScore: number,
  jdClarityScore: number,
  scamRiskScore: number,
  exploitationRiskScore: number,
): Recommendation {
  if (scamRiskScore >= 56 || exploitationRiskScore >= 56) return "Avoid";
  if (overallSafetyScore < 50) return "Clarify First";
  if (jdClarityScore < 60) return "Clarify First";
  return "Apply";
}

function getRecommendationReason(recommendation: Recommendation, overallSafetyScore: number, jdClarityScore: number) {
  if (recommendation === "Avoid") {
    return "High risk signals were detected. Treat this as a possible red flag and avoid unless the employer can clarify through official channels.";
  }

  if (recommendation === "Clarify First") {
    return `Safety score is ${overallSafetyScore}/100 and clarity score is ${jdClarityScore}/100. Ask follow-up questions before applying.`;
  }

  return "The JD has enough clarity and limited risk signals for a normal application, while still asking practical follow-up questions.";
}

function positiveSignalLevel(score: number): SignalLevel {
  if (score >= 70) return "Strong";
  if (score >= 35) return "Moderate";
  if (score > 0) return "Weak";
  return "Missing";
}

function riskLevel(score: number): RiskLevel {
  if (score >= 56) return "High";
  if (score >= 28) return "Medium";
  return "Low";
}

function totalCount(matches: PatternMatch[]) {
  return matches.reduce((total, match) => total + match.count, 0);
}

function uniqueTranslations(translations: RealityTranslation[]) {
  const seen = new Set<string>();

  return translations.filter((translation) => {
    const key = `${translation.phrase}:${translation.translation}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function clamp(score: number) {
  return Math.max(0, Math.min(100, Math.round(score)));
}
