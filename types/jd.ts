export type Recommendation = "Apply" | "Clarify First" | "Avoid";

export type SignalLevel = "Strong" | "Moderate" | "Weak" | "Missing";

export type RiskLevel = "Low" | "Medium" | "High";

export type RoleCategory = "coding" | "design" | "marketing" | "sales" | "admin" | "data";

export type PatternMatch = {
  phrase: string;
  count: number;
};

export type PositiveSignal = {
  score: number;
  level: SignalLevel;
  matchedPatterns: PatternMatch[];
  summary: string;
};

export type RiskSignal = {
  score: number;
  level: RiskLevel;
  matchedPatterns: PatternMatch[];
  summary: string;
};

export type RoleOverloadSignal = RiskSignal & {
  detectedCategories: RoleCategory[];
};

export type RealityTranslation = {
  phrase: string;
  translation: string;
};

export type JDXRayRequest = {
  jobDescription: string;
};

export type JDXRayResult = {
  overallSafetyScore: number;
  jdClarityScore: number;
  salaryTransparencySignal: PositiveSignal;
  mentorSignal: PositiveSignal;
  kpiClarity: PositiveSignal;
  roleOverloadRisk: RoleOverloadSignal;
  scamLikeSignal: RiskSignal;
  exploitationRisk: RiskSignal;
  learningValue: PositiveSignal;
  vagueSignals: PatternMatch[];
  realityTranslation: RealityTranslation[];
  questionsToAskEmployer: string[];
  recommendation: Recommendation;
  recommendationReason: string;
  scannedAt: string;
};
