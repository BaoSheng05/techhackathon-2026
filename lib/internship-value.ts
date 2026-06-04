import {
  careerDNAProfiles,
  companies,
  evidenceExamples,
  jdScanExamples,
  jobPosts,
  skills,
  studentProfiles,
  trustDNAExamples,
} from "@/data/mock-data";
import { evaluateCompanyTrust, mockTrustCompanies } from "@/lib/company-trust";
import { scanJobDescription } from "@/lib/jdScanner";
import type { GeneratedCareerDNA } from "@/lib/career-dna";
import type { SkillFingerprintResult } from "@/lib/proof-passport";
import type { JobPost, StudentProfile } from "@/types/proofpath";

export type MatrixQuadrant = "Ideal Internship" | "High-Risk High-Growth" | "Safe but Low Growth" | "Avoid";
export type ValueRecommendation = "Apply Now" | "Repair First" | "Clarify First" | "Avoid";

export type StudentDecisionProfile = {
  id: string;
  name: string;
  course: string;
  targetDirection: string;
  workstyleType: string;
  claimedSkillIds: string[];
  provenSkillIds: string[];
};

export type InternshipValueDecision = {
  student: StudentDecisionProfile;
  job: JobPost;
  companyName: string;
  learningValueScore: number;
  survivalDifficultyScore: number;
  quadrant: MatrixQuadrant;
  recommendation: ValueRecommendation;
  reason: string;
  explanation: string[];
  suggestedNextAction: string;
  learningFactors: Array<{ label: string; points: number; active: boolean }>;
  survivalFactors: Array<{ label: string; points: number; active: boolean }>;
  requiredSkillNames: string[];
  missingProofSkills: string[];
  companyTrustScore: number;
  ghostJobRisk: string;
};

const targetDirectionSkillMap: Record<string, string[]> = {
  Software: ["skill-frontend", "skill-api", "skill-product-thinking"],
  Data: ["skill-data-analysis", "skill-dashboarding", "skill-financial-modeling"],
  AI: ["skill-data-analysis", "skill-dashboarding"],
  Cybersecurity: ["skill-api", "skill-product-thinking"],
  Product: ["skill-product-thinking", "skill-ux-research", "skill-presentation"],
  "Business Analyst": ["skill-data-analysis", "skill-dashboarding", "skill-presentation", "skill-operations"],
};

const declaredSkillToSkillIds: Record<string, string[]> = {
  Python: ["skill-data-analysis"],
  SQL: ["skill-data-analysis", "skill-dashboarding"],
  React: ["skill-frontend"],
  Java: ["skill-api"],
  "Machine Learning": ["skill-data-analysis"],
  "Data Cleaning": ["skill-data-analysis"],
  "Backend API": ["skill-api"],
  Communication: ["skill-presentation", "skill-copywriting"],
  Leadership: ["skill-product-thinking", "skill-operations"],
  "GitHub Documentation": ["skill-product-thinking"],
};

export function getMockStudentDecisionProfiles(): StudentDecisionProfile[] {
  return studentProfiles.map((student) => toStudentDecisionProfile(student));
}

export function getInternshipJobPosts() {
  return jobPosts;
}

export function createLocalStudentDecisionProfile(
  profile: GeneratedCareerDNA,
  fingerprints: SkillFingerprintResult[],
): StudentDecisionProfile {
  const claimedSkillIds = Array.from(
    new Set(profile.selectedSkills.flatMap((skill) => declaredSkillToSkillIds[skill.name] ?? [])),
  );
  const provenFromOnboarding = profile.selectedSkills
    .filter((skill) => skill.evidence !== "No evidence yet")
    .flatMap((skill) => declaredSkillToSkillIds[skill.name] ?? []);
  const provenFromFingerprints = fingerprints.flatMap((fingerprint) => declaredSkillToSkillIds[fingerprint.targetSkill] ?? []);

  return {
    id: "local-student",
    name: "My Career DNA Profile",
    course: "Local MVP profile",
    targetDirection: profile.targetDirection,
    workstyleType: profile.workstyleType,
    claimedSkillIds,
    provenSkillIds: Array.from(new Set([...provenFromOnboarding, ...provenFromFingerprints])),
  };
}

export function evaluateInternshipValue(student: StudentDecisionProfile, job: JobPost): InternshipValueDecision {
  const company = companies.find((item) => item.id === job.companyId);
  const jdExample = jdScanExamples.find((item) => item.jobPostId === job.id);
  const trustExample = company ? trustDNAExamples.find((item) => item.companyId === company.id) : undefined;
  const trustCompany = mockTrustCompanies.find((item) => item.name === company?.name) ?? mockTrustCompanies[0];
  const evaluatedTrust = evaluateCompanyTrust(trustCompany);
  const jdText = `${job.title}. ${job.description}. ${job.stipendRange ?? ""}. ${jdExample?.summary ?? ""}`;
  const jdScan = scanJobDescription(jdText);

  const requiredSkillNames = job.requiredSkillIds.map((skillId) => skillName(skillId));
  const missingProofSkills = job.requiredSkillIds.filter((skillId) => !student.provenSkillIds.includes(skillId)).map((skillId) => skillName(skillId));
  const roleMatchesTarget = doesRoleMatchTarget(student, job);
  const producesPortfolioEvidence = hasPortfolioOutput(job);
  const strongSkillGrowth = hasStrongSkillGrowth(student, job);
  const companyTrustPositive = evaluatedTrust.trustScore >= 75 || trustExample?.overallTrustScore !== undefined && trustExample.overallTrustScore >= 75;
  const mentorMentioned = jdScan.mentorSignal.score > 0 || trustExample?.trustSignals.some((signal) => signal.toLowerCase().includes("mentor")) === true;
  const kpiClear = jdScan.kpiClarity.score > 0 || (jdExample?.clarityScore ?? 0) >= 75;
  const roleOverload = jdScan.roleOverloadRisk.level !== "Low" || job.requiredSkillIds.length >= 4;
  const vagueJd = jdScan.jdClarityScore < 60 || jdExample?.riskSignals.some((signal) => signal.toLowerCase().includes("ad hoc")) === true;
  const missingMentor = !mentorMentioned;
  const studentLacksRequiredProof = missingProofSkills.length > 0;
  const workstyleMismatch = hasWorkstyleMismatch(student, job);
  const ghostJobRisk = evaluatedTrust.ghostJobRisk !== "Low";
  const exploitationRisk = jdScan.exploitationRisk.level !== "Low" || jdExample?.riskLevel === "high";

  const learningFactors = [
    { label: "Mentor mentioned", points: 15, active: mentorMentioned },
    { label: "KPI clear", points: 10, active: kpiClear },
    { label: "Role matches target direction", points: 15, active: roleMatchesTarget },
    { label: "Produces portfolio evidence", points: 15, active: producesPortfolioEvidence },
    { label: "Strong skill growth", points: 15, active: strongSkillGrowth },
    { label: "Company trust positive", points: 10, active: companyTrustPositive },
  ];
  const survivalFactors = [
    { label: "Role overload", points: 20, active: roleOverload },
    { label: "Vague JD", points: 15, active: vagueJd },
    { label: "Missing mentor", points: 15, active: missingMentor },
    { label: "Student lacks required proof", points: 20, active: studentLacksRequiredProof },
    { label: "Workstyle mismatch", points: 15, active: workstyleMismatch },
    { label: "Ghost job risk", points: 10, active: ghostJobRisk },
    { label: "Exploitation risk", points: 20, active: exploitationRisk },
  ];

  const learningValueScore = scoreFactors(learningFactors);
  const survivalDifficultyScore = scoreFactors(survivalFactors);
  const quadrant = getQuadrant(learningValueScore, survivalDifficultyScore);
  const recommendation = getRecommendation(quadrant, studentLacksRequiredProof);

  return {
    student,
    job,
    companyName: company?.name ?? "Unknown company",
    learningValueScore,
    survivalDifficultyScore,
    quadrant,
    recommendation,
    reason: getReason(quadrant, job.title, mentorMentioned, vagueJd, roleOverload, missingProofSkills),
    explanation: [
      `Learning value is ${learningValueScore}/80 based on mentor, KPI, role fit, portfolio, skill growth, and company trust signals.`,
      `Survival difficulty is ${survivalDifficultyScore}/95 based on overload, vagueness, mentor gap, proof gap, workstyle, ghost-job, and exploitation signals.`,
      `${missingProofSkills.length} required skill${missingProofSkills.length === 1 ? "" : "s"} need stronger proof for this role.`,
    ],
    suggestedNextAction: getSuggestedNextAction(recommendation, missingProofSkills, missingMentor, vagueJd),
    learningFactors,
    survivalFactors,
    requiredSkillNames,
    missingProofSkills,
    companyTrustScore: evaluatedTrust.trustScore,
    ghostJobRisk: evaluatedTrust.ghostJobRisk,
  };
}

function toStudentDecisionProfile(student: StudentProfile): StudentDecisionProfile {
  const proofSkillIds = evidenceExamples.filter((evidence) => evidence.studentId === student.id).flatMap((evidence) => evidence.skillIds);
  const careerDNA = careerDNAProfiles.find((profile) => profile.studentId === student.id);

  return {
    id: student.id,
    name: student.name,
    course: student.course,
    targetDirection: careerDNA?.primaryTrack ?? student.careerInterests[0] ?? "Exploring",
    workstyleType: student.id === "student-amira" ? "Independent Problem Solver" : student.id === "student-hariz" ? "Structured Technical Builder" : "Collaborative Communicator",
    claimedSkillIds: student.skills,
    provenSkillIds: Array.from(new Set(proofSkillIds)),
  };
}

function scoreFactors(factors: Array<{ points: number; active: boolean }>) {
  return factors.reduce((total, factor) => total + (factor.active ? factor.points : 0), 0);
}

function getQuadrant(learningValueScore: number, survivalDifficultyScore: number): MatrixQuadrant {
  const highLearning = learningValueScore >= 45;
  const highDifficulty = survivalDifficultyScore >= 45;

  if (highLearning && !highDifficulty) return "Ideal Internship";
  if (highLearning && highDifficulty) return "High-Risk High-Growth";
  if (!highLearning && !highDifficulty) return "Safe but Low Growth";
  return "Avoid";
}

function getRecommendation(quadrant: MatrixQuadrant, studentLacksRequiredProof: boolean): ValueRecommendation {
  if (quadrant === "Ideal Internship") return studentLacksRequiredProof ? "Repair First" : "Apply Now";
  if (quadrant === "High-Risk High-Growth") return "Clarify First";
  if (quadrant === "Safe but Low Growth") return studentLacksRequiredProof ? "Repair First" : "Clarify First";
  return "Avoid";
}

function getReason(
  quadrant: MatrixQuadrant,
  jobTitle: string,
  mentorMentioned: boolean,
  vagueJd: boolean,
  roleOverload: boolean,
  missingProofSkills: string[],
) {
  if (quadrant === "High-Risk High-Growth") {
    return `This ${jobTitle} role offers meaningful growth, but ${vagueJd ? "the JD is vague" : "some risk signals remain"}${mentorMentioned ? "" : " and no mentor is clearly mentioned"}.`;
  }

  if (quadrant === "Ideal Internship") {
    return `This ${jobTitle} role has strong learning value with manageable survival difficulty.`;
  }

  if (quadrant === "Safe but Low Growth") {
    return `This ${jobTitle} role looks relatively manageable, but learning and portfolio signals are limited.`;
  }

  return `This ${jobTitle} role has high survival difficulty${roleOverload ? " and possible role overload" : ""}${missingProofSkills.length > 0 ? " while required proof is missing" : ""}.`;
}

function getSuggestedNextAction(
  recommendation: ValueRecommendation,
  missingProofSkills: string[],
  missingMentor: boolean,
  vagueJd: boolean,
) {
  if (recommendation === "Apply Now") return "Apply now, then prepare two proof stories for interview screening.";
  if (recommendation === "Repair First") {
    const skill = missingProofSkills[0] ?? "the most relevant skill";
    return `Complete a micro-proof for ${skill} before applying.`;
  }
  if (recommendation === "Clarify First") {
    if (missingMentor && vagueJd) return "Ask about mentor support and first-month deliverables before applying.";
    if (missingMentor) return "Ask who will supervise the intern and how often check-ins happen.";
    return "Ask for clearer deliverables, work scope, and success metrics before applying.";
  }
  return "Avoid this role for now and look for a clearer internship with stronger support signals.";
}

function doesRoleMatchTarget(student: StudentDecisionProfile, job: JobPost) {
  const target = student.targetDirection;
  const directMatch = job.title.toLowerCase().includes(target.toLowerCase().split(" ")[0]);
  const targetSkills = targetDirectionSkillMap[target] ?? Object.entries(targetDirectionSkillMap).find(([key]) => target.includes(key))?.[1] ?? [];

  return directMatch || job.requiredSkillIds.some((skillId) => targetSkills.includes(skillId));
}

function hasPortfolioOutput(job: JobPost) {
  const text = `${job.title} ${job.description}`.toLowerCase();
  return ["build", "analyze", "dashboard", "present", "features", "research", "summarize", "reporting"].some((word) =>
    text.includes(word),
  );
}

function hasStrongSkillGrowth(student: StudentDecisionProfile, job: JobPost) {
  const requiredSkillSet = new Set(job.requiredSkillIds);
  const claimedOverlap = student.claimedSkillIds.filter((skillId) => requiredSkillSet.has(skillId)).length;
  const missingButRelevant = job.requiredSkillIds.some((skillId) => !student.provenSkillIds.includes(skillId));

  return claimedOverlap > 0 || missingButRelevant;
}

function hasWorkstyleMismatch(student: StudentDecisionProfile, job: JobPost) {
  const text = `${job.title} ${job.description}`.toLowerCase();
  const technicalRole = ["engineer", "developer", "api", "software", "data"].some((word) => text.includes(word));
  const broadRole = ["growth", "business", "operations", "support", "coordination"].some((word) => text.includes(word));

  if (student.workstyleType === "Structured Technical Builder" && broadRole) return true;
  if (student.workstyleType === "Collaborative Communicator" && technicalRole && !text.includes("research")) return true;
  return false;
}

function skillName(skillId: string) {
  return skills.find((skill) => skill.id === skillId)?.name ?? skillId;
}
