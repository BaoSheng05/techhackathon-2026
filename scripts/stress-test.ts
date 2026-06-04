import { averageScore, clampScore, calculateDashboardProofPathScore } from "@/lib/scoring";
import { scanJobDescription } from "@/lib/jdScanner";
import { evaluateCompanyTrust, calculateGhostJobRisk } from "@/lib/company-trust";
import { evaluateInternshipValue } from "@/lib/internship-value";
import { generateCareerDNA } from "@/lib/career-dna";
import type { CompanyTrustProfile } from "@/lib/company-trust";
import type { JobPost } from "@/types/proofpath";

// Color utilities
const colors = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
};

let totalPassed = 0;
let totalFailed = 0;

function section(name: string) {
  console.log(`\n${colors.bold}${colors.cyan}=== STRESS TEST SECTION: ${name} ===${colors.reset}`);
}

function test(name: string, fn: () => void) {
  try {
    fn();
    console.log(`  ${colors.green}✓ PASS:${colors.reset} ${name}`);
    totalPassed++;
  } catch (error) {
    const err = error as Error;
    console.log(`  ${colors.red}✗ FAIL:${colors.reset} ${name}`);
    console.error(`    ${colors.dim}Error: ${err?.message || String(error)}${colors.reset}`);
    totalFailed++;
  }
}

// ----------------------------------------------------
// SECTION 1: SCORING ENGINE
// ----------------------------------------------------
section("Scoring Engine");

test("averageScore handles empty arrays safely", () => {
  const result = averageScore([]);
  if (result !== 0) throw new Error(`Expected 0, got ${result}`);
});

test("averageScore handles negative averages correctly", () => {
  const result = averageScore([-10, -20, -30]);
  if (result !== -20) throw new Error(`Expected -20, got ${result}`);
});

test("averageScore handles large numbers and floating points", () => {
  const result = averageScore([99.4, 99.6, 100.2]);
  if (result !== 100) throw new Error(`Expected 100, got ${result}`);
});

test("clampScore restricts lower and upper boundaries", () => {
  if (clampScore(-50) !== 0) throw new Error("Lower clamp failed");
  if (clampScore(250) !== 100) throw new Error("Upper clamp failed");
  if (clampScore(78) !== 78) throw new Error("Standard clamp failed");
});

test("calculateDashboardProofPathScore handles zero inputs", () => {
  const result = calculateDashboardProofPathScore({
    provenSkillsCount: 0,
    hasRecentEvidence: false,
    workstyleMatchesTargetRole: false,
    biggestFriction: "",
    hasAnyProofEvidence: false,
  });
  // Base 40, no bonuses, subtract 10 for no proof evidence = 30
  if (result.score !== 30) throw new Error(`Expected 30, got ${result.score}`);
});

test("calculateDashboardProofPathScore handles overflow and max bonus limits", () => {
  const result = calculateDashboardProofPathScore({
    provenSkillsCount: 9999, // Max skill bonus is capped at +25
    hasRecentEvidence: true, // +10
    workstyleMatchesTargetRole: true, // +10
    biggestFriction: "None",
    hasAnyProofEvidence: true,
  });
  // Base 40 + 25 + 10 + 10 = 85
  if (result.score !== 85) throw new Error(`Expected 85, got ${result.score}`);
});

// ----------------------------------------------------
// SECTION 2: JOB DESCRIPTION SCANNER
// ----------------------------------------------------
section("Job Description Scanner");

test("scanJobDescription handles empty string gracefully", () => {
  const result = scanJobDescription("");
  if (typeof result.overallSafetyScore !== "number") throw new Error("Safety score was not a number");
  if (result.vagueSignals.length > 0) throw new Error("Vague signals matched empty string");
});

test("scanJobDescription handles HTML injection payloads without crash", () => {
  const payload = "<script>alert('xss')</script><div class=\"dangerous\">unpaid work, whatsapp only, high income</div>";
  const result = scanJobDescription(payload);
  // Should successfully identify "unpaid work", "whatsapp only", "high income" inside the text
  const scamRisk = result.scamLikeSignal.score;
  const exploitationRisk = result.exploitationRisk.score;
  if (scamRisk === 0 || exploitationRisk === 0) {
    throw new Error(`Failed to scan keywords inside HTML markup: scamRisk=${scamRisk}, exploitationRisk=${exploitationRisk}`);
  }
});

test("scanJobDescription handles SQL Injection patterns safely", () => {
  const sqlPayload = "SELECT * FROM proofpath_jobs WHERE id = '1' OR '1'='1' -- DROP TABLE users;";
  const result = scanJobDescription(sqlPayload);
  if (typeof result.jdClarityScore !== "number") throw new Error("SQL injection broke scanner");
});

test("scanJobDescription parses extremely long input (1MB) under a tight timeout", () => {
  // Generate 1MB of text
  const baseText = "Beginner Data Analyst Intern, mentor support, allowance, paid, SQL, spreadsheets. ";
  const repeatCount = Math.floor(1000000 / baseText.length);
  const largeJd = baseText.repeat(repeatCount);

  const start = Date.now();
  const result = scanJobDescription(largeJd);
  const duration = Date.now() - start;

  console.log(`    ${colors.dim}1MB JD Scan Duration: ${duration}ms${colors.reset}`);
  if (duration > 1500) {
    throw new Error(`Performance warning: scanning 1MB JD took too long (${duration}ms)`);
  }
  if (result.overallSafetyScore < 0 || result.overallSafetyScore > 100) {
    throw new Error(`Safety score out of bounds: ${result.overallSafetyScore}`);
  }
});

test("scanJobDescription handles multi-category overload JD correctly", () => {
  const overloadJd = `
    Required skills:
    Python, SQL, React, Node.js, Kubernetes, AWS, UI/UX, product design, marketing content, financial modeling.
    Keywords representing multiple departments to trigger category detector.
  `;
  const result = scanJobDescription(overloadJd);
  if (result.roleOverloadRisk.detectedCategories.length < 3) {
    throw new Error(`Expected at least 3 categories, detected: ${result.roleOverloadRisk.detectedCategories.join(", ")}`);
  }
});

// ----------------------------------------------------
// SECTION 3: COMPANY TRUST DNA
// ----------------------------------------------------
section("Company Trust DNA");

const extremeCompany: CompanyTrustProfile = {
  id: "extreme-company",
  name: "Extreme Stress Test Corp",
  industry: "Testing",
  location: "Cloud",
  description: "An extreme mock company to test bounds.",
  simulatedSsmStatus: "Simulated Unverified",
  companyProfileCompleteness: -100, // Negative input
  officeLocationProof: 9999,         // Overflow input
  websiteContactAvailability: NaN,   // NaN input
  averageJdClarity: 50,
  salaryTransparencyBehavior: 50,
  candidateResponseSignal: 50,
  jobOpenDays: 999999,
  applicationsCount: 999999,
  interviewCount: -50,
  employerLastUpdateDays: 999999,
};

test("calculateGhostJobRisk handles extreme numbers and negatives", () => {
  const risk = calculateGhostJobRisk(extremeCompany);
  if (risk !== "High") throw new Error(`Expected High ghost job risk, got ${risk}`);
});

test("evaluateCompanyTrust handles malformed and out-of-bounds fields gracefully", () => {
  const result = evaluateCompanyTrust(extremeCompany);
  if (isNaN(result.trustScore)) throw new Error("Trust score is NaN");
  if (result.trustScore < 0 || result.trustScore > 100) {
    throw new Error(`Trust score went out of bounds: ${result.trustScore}`);
  }
});

// ----------------------------------------------------
// SECTION 4: INTERNSHIP VALUE MATRIX
// ----------------------------------------------------
section("Internship Value Matrix");

test("evaluateInternshipValue processes extreme student and job inputs", () => {
  const student = {
    id: "empty-student",
    name: "Edge Case Student",
    course: "Testing",
    targetDirection: "Software",
    workstyleType: "Unknown",
    claimedSkillIds: [],
    provenSkillIds: [],
  };

  const job: JobPost = {
    id: "extreme-job",
    companyId: "trusted-company",
    title: "Software Intern",
    location: "KL",
    workMode: "hybrid",
    stipendRange: "RM 1000",
    description: "Build frontend React modules with guidance",
    requiredSkillIds: ["skill-frontend", "skill-api"],
    jdScanResultId: "intern-frontend-dashboard",
  };

  const result = evaluateInternshipValue(student, job);
  if (result.missingProofSkills.length !== 2) {
    throw new Error(`Expected 2 missing proof skills, got ${result.missingProofSkills.length}`);
  }
  if (!result.recommendation || !result.quadrant) {
    throw new Error("Missing recommendation or quadrant fields");
  }
});

// ----------------------------------------------------
// SECTION 5: CAREER DNA ENGINE
// ----------------------------------------------------
section("Career DNA Engine");

test("generateCareerDNA evaluates empty skill list and all blocker options", () => {
  const result = generateCareerDNA({
    selectedSkills: [],
    evidenceBySkill: {},
    workstyleAnswers: {
      vagueTasks: 1,
      debugAlone: 1,
      stepByStep: 5,
      communicateOften: 1,
      repetitiveTasks: 5,
      fastChange: 1,
    },
    targetDirection: "Software",
    blockers: ["I lack confidence.", "My direction is unclear.", "Location or timing is difficult."],
  });

  if (result.score.overallScore < 35 || result.score.overallScore > 95) {
    throw new Error(`Overall score out of bounds: ${result.score.overallScore}`);
  }
  if (result.workstyleType !== "Structured Technical Builder" && result.workstyleType !== "Guided Builder") {
    throw new Error(`Expected Structured Builder, got ${result.workstyleType}`);
  }
});

// ----------------------------------------------------
// BENCHMARKS AND CONCLUSION
// ----------------------------------------------------
console.log(`\n${colors.bold}${colors.cyan}=====================================${colors.reset}`);
console.log(`${colors.bold}STRESS TEST SUMMARY:${colors.reset}`);
console.log(`  Passed: ${colors.green}${totalPassed}${colors.reset}`);
console.log(`  Failed: ${colors.red}${totalFailed}${colors.reset}`);
console.log(`${colors.bold}${colors.cyan}=====================================${colors.reset}\n`);

if (totalFailed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
