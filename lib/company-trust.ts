export type TrustBadgeLevel = "Verified Company" | "Partial Verification" | "Unverified / Caution";
export type GhostJobRisk = "Low" | "Medium" | "High";

export type TrustDimension = {
  label: string;
  score: number;
  summary: string;
};

export type CompanyTrustProfile = {
  id: string;
  name: string;
  industry: string;
  location: string;
  description: string;
  simulatedSsmStatus: "Simulated Active" | "Simulated Needs Clarification" | "Simulated Unverified";
  companyProfileCompleteness: number;
  officeLocationProof: number;
  websiteContactAvailability: number;
  averageJdClarity: number;
  salaryTransparencyBehavior: number;
  candidateResponseSignal: number;
  jobOpenDays: number;
  applicationsCount: number;
  interviewCount: number;
  employerLastUpdateDays: number;
};

export type EvaluatedCompanyTrust = CompanyTrustProfile & {
  trustScore: number;
  trustBadge: TrustBadgeLevel;
  ghostJobRisk: GhostJobRisk;
  dimensions: TrustDimension[];
  positiveSignals: string[];
  riskSignals: string[];
};

export const mockTrustCompanies: CompanyTrustProfile[] = [
  {
    id: "trusted-company",
    name: "NovaGrid Analytics",
    industry: "Data and SaaS",
    location: "Kuala Lumpur, Malaysia",
    description: "A simulated trusted employer profile with complete company and internship information.",
    simulatedSsmStatus: "Simulated Active",
    companyProfileCompleteness: 94,
    officeLocationProof: 88,
    websiteContactAvailability: 92,
    averageJdClarity: 86,
    salaryTransparencyBehavior: 90,
    candidateResponseSignal: 84,
    jobOpenDays: 21,
    applicationsCount: 18,
    interviewCount: 6,
    employerLastUpdateDays: 5,
  },
  {
    id: "partial-company",
    name: "Orbit Commerce Studio",
    industry: "E-commerce",
    location: "Petaling Jaya, Malaysia",
    description: "A simulated partial-verification employer with some clear signals and some items to clarify.",
    simulatedSsmStatus: "Simulated Needs Clarification",
    companyProfileCompleteness: 68,
    officeLocationProof: 55,
    websiteContactAvailability: 74,
    averageJdClarity: 61,
    salaryTransparencyBehavior: 58,
    candidateResponseSignal: 62,
    jobOpenDays: 48,
    applicationsCount: 24,
    interviewCount: 2,
    employerLastUpdateDays: 18,
  },
  {
    id: "risky-company",
    name: "Summit Talent Labs",
    industry: "Recruitment Technology",
    location: "Singapore",
    description: "A simulated caution profile with incomplete trust signals and higher ghost-job risk.",
    simulatedSsmStatus: "Simulated Unverified",
    companyProfileCompleteness: 42,
    officeLocationProof: 28,
    websiteContactAvailability: 36,
    averageJdClarity: 39,
    salaryTransparencyBehavior: 24,
    candidateResponseSignal: 31,
    jobOpenDays: 74,
    applicationsCount: 31,
    interviewCount: 0,
    employerLastUpdateDays: 43,
  },
];

function safeNum(val: unknown, fallback = 0): number {
  if (val === null || val === undefined) return fallback;
  const num = Number(val);
  return isNaN(num) ? fallback : num;
}

export function evaluateCompanyTrust(company: CompanyTrustProfile): EvaluatedCompanyTrust {
  const sanitizedCompany: CompanyTrustProfile = {
    ...company,
    companyProfileCompleteness: safeNum(company.companyProfileCompleteness),
    officeLocationProof: safeNum(company.officeLocationProof),
    websiteContactAvailability: safeNum(company.websiteContactAvailability),
    averageJdClarity: safeNum(company.averageJdClarity),
    salaryTransparencyBehavior: safeNum(company.salaryTransparencyBehavior),
    candidateResponseSignal: safeNum(company.candidateResponseSignal),
    jobOpenDays: safeNum(company.jobOpenDays),
    applicationsCount: safeNum(company.applicationsCount),
    interviewCount: safeNum(company.interviewCount),
    employerLastUpdateDays: safeNum(company.employerLastUpdateDays),
  };

  const ghostJobRisk = calculateGhostJobRisk(sanitizedCompany);
  const dimensions = buildDimensions(sanitizedCompany, ghostJobRisk);
  const trustScore = calculateTrustScore(sanitizedCompany, ghostJobRisk);
  const trustBadge = getTrustBadge(trustScore);

  return {
    ...sanitizedCompany,
    trustScore,
    trustBadge,
    ghostJobRisk,
    dimensions,
    positiveSignals: getPositiveSignals(sanitizedCompany, ghostJobRisk),
    riskSignals: getRiskSignals(sanitizedCompany, ghostJobRisk),
  };
}

export function calculateGhostJobRisk(company: CompanyTrustProfile): GhostJobRisk {
  const jobOpenDays = safeNum(company.jobOpenDays);
  const applicationsCount = safeNum(company.applicationsCount);
  const interviewCount = safeNum(company.interviewCount);
  const employerLastUpdateDays = safeNum(company.employerLastUpdateDays);

  if (
    jobOpenDays >= 60 &&
    applicationsCount > 10 &&
    interviewCount <= 0 &&
    employerLastUpdateDays > 30
  ) {
    return "High";
  }

  if (jobOpenDays >= 45 && interviewCount <= 2) {
    return "Medium";
  }

  return "Low";
}

function calculateTrustScore(company: CompanyTrustProfile, ghostJobRisk: GhostJobRisk) {
  const baseScore = Math.round(
    (company.companyProfileCompleteness +
      company.officeLocationProof +
      company.websiteContactAvailability +
      company.averageJdClarity +
      company.salaryTransparencyBehavior +
      company.candidateResponseSignal) /
      6,
  );
  const ssmAdjustment =
    company.simulatedSsmStatus === "Simulated Active"
      ? 8
      : company.simulatedSsmStatus === "Simulated Needs Clarification"
        ? -4
        : -12;
  const ghostPenalty = ghostJobRisk === "High" ? -18 : ghostJobRisk === "Medium" ? -8 : 4;

  return Math.max(0, Math.min(100, baseScore + ssmAdjustment + ghostPenalty));
}

function getTrustBadge(score: number): TrustBadgeLevel {
  if (score >= 75) return "Verified Company";
  if (score >= 50) return "Partial Verification";
  return "Unverified / Caution";
}

function buildDimensions(company: CompanyTrustProfile, ghostJobRisk: GhostJobRisk): TrustDimension[] {
  return [
    {
      label: "Simulated SSM status",
      score:
        company.simulatedSsmStatus === "Simulated Active"
          ? 90
          : company.simulatedSsmStatus === "Simulated Needs Clarification"
            ? 55
            : 25,
      summary: company.simulatedSsmStatus,
    },
    {
      label: "Company profile completeness",
      score: company.companyProfileCompleteness,
      summary: scoreSummary(company.companyProfileCompleteness, "profile details"),
    },
    {
      label: "Office/location proof",
      score: company.officeLocationProof,
      summary: scoreSummary(company.officeLocationProof, "office or location evidence"),
    },
    {
      label: "Website/contact availability",
      score: company.websiteContactAvailability,
      summary: scoreSummary(company.websiteContactAvailability, "website and contact channels"),
    },
    {
      label: "Average JD clarity",
      score: company.averageJdClarity,
      summary: scoreSummary(company.averageJdClarity, "job description clarity"),
    },
    {
      label: "Salary transparency behavior",
      score: company.salaryTransparencyBehavior,
      summary: scoreSummary(company.salaryTransparencyBehavior, "stipend or salary clarity"),
    },
    {
      label: "Ghost Job Risk Signal",
      score: ghostJobRisk === "Low" ? 86 : ghostJobRisk === "Medium" ? 52 : 18,
      summary: `${ghostJobRisk} ghost-job risk signal based on mock hiring activity.`,
    },
    {
      label: "Candidate response signal",
      score: company.candidateResponseSignal,
      summary: scoreSummary(company.candidateResponseSignal, "candidate response behavior"),
    },
  ];
}

function getPositiveSignals(company: CompanyTrustProfile, ghostJobRisk: GhostJobRisk) {
  const signals: string[] = [];

  if (company.simulatedSsmStatus === "Simulated Active") {
    signals.push("Simulated company status appears active in demo data.");
  }
  if (company.companyProfileCompleteness >= 70) {
    signals.push("Company profile includes enough context for students to understand the employer.");
  }
  if (company.officeLocationProof >= 70) {
    signals.push("Office or location proof is reasonably complete in the simulated record.");
  }
  if (company.websiteContactAvailability >= 70) {
    signals.push("Website and contact channels are available in the simulated profile.");
  }
  if (company.averageJdClarity >= 70) {
    signals.push("Average JD clarity is strong enough for students to understand role expectations.");
  }
  if (company.salaryTransparencyBehavior >= 70) {
    signals.push("Salary or stipend behavior is transparent in recent mock job posts.");
  }
  if (ghostJobRisk === "Low") {
    signals.push("Ghost Job Risk Signal is low based on mock hiring activity.");
  }
  if (company.candidateResponseSignal >= 70) {
    signals.push("Candidate response signal suggests the employer replies within a reasonable demo window.");
  }

  return signals.length > 0 ? signals : ["No strong positive signal is visible yet in the simulated MVP data."];
}

function getRiskSignals(company: CompanyTrustProfile, ghostJobRisk: GhostJobRisk) {
  const signals: string[] = [];

  if (company.simulatedSsmStatus !== "Simulated Active") {
    signals.push("Simulated SSM-like status should be clarified before relying on this employer profile.");
  }
  if (company.companyProfileCompleteness < 60) {
    signals.push("Company profile completeness is low, which is a trust risk signal.");
  }
  if (company.officeLocationProof < 60) {
    signals.push("Office or location proof is incomplete and should be clarified.");
  }
  if (company.websiteContactAvailability < 60) {
    signals.push("Website or contact availability is weak in the simulated profile.");
  }
  if (company.averageJdClarity < 60) {
    signals.push("Average JD clarity is low, so students should clarify scope and expectations.");
  }
  if (company.salaryTransparencyBehavior < 60) {
    signals.push("Salary transparency behavior is weak, which is a possible red flag for interns.");
  }
  if (ghostJobRisk !== "Low") {
    signals.push(`Ghost Job Risk Signal is ${ghostJobRisk.toLowerCase()} based on mock open-role activity.`);
  }
  if (company.candidateResponseSignal < 60) {
    signals.push("Candidate response signal is weak, so students may experience slow or unclear communication.");
  }

  return signals.length > 0 ? signals : ["No major risk signal is visible in the simulated MVP trust layer."];
}

function scoreSummary(score: number, subject: string) {
  if (score >= 75) return `Strong ${subject} in simulated data.`;
  if (score >= 50) return `Partial ${subject}; students should clarify details.`;
  return `Weak ${subject}; this is a risk signal to clarify.`;
}
