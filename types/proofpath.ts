export type VerificationSource =
  | "student_attested"
  | "portfolio_link"
  | "mock_company_registry"
  | "mock_payroll_signal"
  | "mock_university_record"
  | "simulated_review";

export type VerificationStatus =
  | "simulated_verified"
  | "student_attested"
  | "needs_clarification"
  | "unverified"
  | "not_applicable";

export type SkillCategory =
  | "technical"
  | "business"
  | "design"
  | "communication"
  | "operations"
  | "data";

export type RiskLevel = "low" | "medium" | "high";

export type ScoreBand = "emerging" | "promising" | "strong" | "excellent";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  description: string;
  proofWeight: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  university: string;
  course: string;
  graduationYear: number;
  careerInterests: string[];
  skills: string[];
  proofBadgeIds: string[];
}

export interface Evidence {
  id: string;
  studentId: string;
  skillIds: string[];
  title: string;
  description: string;
  evidenceType: "project" | "case_study" | "coursework" | "certification" | "competition" | "internship_artifact";
  url?: string;
  verificationStatus: VerificationStatus;
  verificationSource: VerificationSource;
  confidenceScore: number;
  submittedAt: string;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  location: string;
  sizeBand: "startup" | "sme" | "mid_market" | "enterprise";
  trustDNAId: string;
  simulatedRegistrationStatus: VerificationStatus;
}

export interface JobPost {
  id: string;
  companyId: string;
  title: string;
  location: string;
  workMode: "onsite" | "hybrid" | "remote";
  stipendRange?: string;
  description: string;
  requiredSkillIds: string[];
  jdScanResultId: string;
}

export interface JDScanResult {
  id: string;
  jobPostId: string;
  clarityScore: number;
  learningValueScore: number;
  riskLevel: RiskLevel;
  riskSignals: string[];
  shouldClarify: string[];
  summary: string;
}

export interface TrustDNA {
  id: string;
  companyId: string;
  overallTrustScore: number;
  verificationStatus: VerificationStatus;
  trustSignals: string[];
  riskSignals: string[];
  lastSimulatedCheck: string;
}

export interface InternshipValueResult {
  id: string;
  jobPostId: string;
  learningScore: number;
  mentorshipScore: number;
  compensationTransparencyScore: number;
  safetyScore: number;
  overallValueScore: number;
  recommendation: string;
}

export interface ProofPathScore {
  studentId: string;
  careerDNAScore: number;
  proofStrengthScore: number;
  jdReadinessScore: number;
  trustAwarenessScore: number;
  overallScore: number;
  band: ScoreBand;
  explanation: string[];
}

export interface CareerDNAProfile {
  id: string;
  studentId: string;
  primaryTrack: string;
  secondaryTrack: string;
  strengths: string[];
  growthAreas: string[];
  recommendedSkillIds: string[];
}

export interface SkillFingerprint {
  skillId: string;
  studentId: string;
  evidenceIds: string[];
  strengthScore: number;
  proofSummary: string;
}

export interface UniversityCourse {
  id: string;
  university: string;
  courseName: string;
  mappedSkillIds: string[];
  careerTracks: string[];
}

export interface ProofBadge {
  id: string;
  studentId: string;
  title: string;
  description: string;
  skillIds: string[];
  verificationStatus: VerificationStatus;
  issuedBy: "ProofPath Demo" | "Mock University" | "Mock Employer";
  issuedAt: string;
}
