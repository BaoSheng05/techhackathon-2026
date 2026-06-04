export type RoleDNAOutput = {
  requiredSkills: string[];
  hiddenWorkstyleRequirements: string[];
  kpis: {
    month1: string;
    month3: string;
    month6: string;
  };
  recommendedProofChallenge: string;
  claritySuggestions: string[];
};

export type AnonymousCandidate = {
  id: string;
  proofPathScore: number;
  provenSkills: string[];
  skillFingerprints: string[];
  bestFitRole: string;
  biggestBlocker: string;
  recommendedAction: string;
};

export const exampleRoleInput = {
  title: "Software Intern",
  roughJd: "Software intern to help with dashboard development.",
};

export const anonymousCandidates: AnonymousCandidate[] = [
  {
    id: "CAND-AX19",
    proofPathScore: 84,
    provenSkills: ["React", "Dashboarding", "GitHub Documentation"],
    skillFingerprints: ["Frontend UI Debugging: 89/100", "Project Explanation: 81/100"],
    bestFitRole: "Frontend Dashboard Intern",
    biggestBlocker: "Backend API proof is still partial",
    recommendedAction: "Invite to dashboard UI challenge and pair with API mentor.",
  },
  {
    id: "CAND-DQ42",
    proofPathScore: 78,
    provenSkills: ["Python", "SQL", "Data Cleaning"],
    skillFingerprints: ["SQL Insight: 82/100", "Python Data Cleaning: 80/100"],
    bestFitRole: "Data Analyst Intern",
    biggestBlocker: "Project explanation needs clearer business impact",
    recommendedAction: "Shortlist for analytics role and ask for one project walkthrough.",
  },
  {
    id: "CAND-PM07",
    proofPathScore: 71,
    provenSkills: ["Communication", "Leadership", "Product Thinking"],
    skillFingerprints: ["Project Explanation: 86/100", "Research Synthesis: 74/100"],
    bestFitRole: "Product Operations Intern",
    biggestBlocker: "Technical proof is limited",
    recommendedAction: "Route to product ops, not engineering-heavy roles.",
  },
];

const skillRules = [
  { keywords: ["dashboard", "frontend", "ui", "react", "web"], skills: ["Frontend basics", "Debugging", "Git workflow"] },
  { keywords: ["api", "backend", "server", "integration"], skills: ["API understanding", "Backend API basics", "Error handling"] },
  { keywords: ["data", "analytics", "sql", "report"], skills: ["SQL basics", "Data cleaning", "Insight explanation"] },
  { keywords: ["machine learning", "ai", "model"], skills: ["Python basics", "Data preparation", "Model evaluation basics"] },
  { keywords: ["product", "research", "user"], skills: ["Product thinking", "User research", "Clear communication"] },
];

export function compileRoleDNA(title: string, roughJd: string): RoleDNAOutput {
  const input = `${title} ${roughJd}`.toLowerCase();
  const requiredSkills = unique([
    ...skillRules.flatMap((rule) => (rule.keywords.some((keyword) => input.includes(keyword)) ? rule.skills : [])),
    ...(input.includes("dashboard") ? ["API understanding"] : []),
  ]);
  const finalRequiredSkills =
    requiredSkills.length > 0 ? requiredSkills : ["Communication", "Problem solving", "Documentation", "Basic tool literacy"];
  const hiddenWorkstyleRequirements = inferWorkstyle(input);
  const challenge = inferProofChallenge(input);

  return {
    requiredSkills: finalRequiredSkills,
    hiddenWorkstyleRequirements,
    kpis: inferKpis(input),
    recommendedProofChallenge: challenge,
    claritySuggestions: [
      "Add the reporting manager or mentor structure.",
      "State first-month deliverables clearly.",
      "Clarify stipend or allowance range.",
      "Separate must-have skills from nice-to-have skills.",
      "Name the proof-of-work challenge candidates can complete before screening.",
    ],
  };
}

function inferWorkstyle(input: string) {
  const requirements = ["Can ask clarification questions", "Can communicate progress weekly"];

  if (input.includes("dashboard") || input.includes("software") || input.includes("api")) {
    requirements.unshift("Can handle vague requirements", "Can debug independently before escalating");
  }

  if (input.includes("data") || input.includes("analytics")) {
    requirements.push("Can check data quality before presenting insights");
  }

  if (input.includes("product") || input.includes("user")) {
    requirements.push("Can synthesize feedback without overclaiming certainty");
  }

  return unique(requirements);
}

function inferKpis(input: string) {
  if (input.includes("dashboard") || input.includes("frontend") || input.includes("software")) {
    return {
      month1: "Fix 2 small UI bugs",
      month3: "Build one dashboard module",
      month6: "Deliver documented feature demo",
    };
  }

  if (input.includes("data") || input.includes("analytics")) {
    return {
      month1: "Clean one sample dataset and explain assumptions",
      month3: "Build one repeatable reporting dashboard",
      month6: "Present a documented insight pack with recommendations",
    };
  }

  return {
    month1: "Complete onboarding task and one small deliverable",
    month3: "Own one scoped project with supervisor feedback",
    month6: "Deliver a documented portfolio-ready project demo",
  };
}

function inferProofChallenge(input: string) {
  if (input.includes("dashboard") || input.includes("frontend") || input.includes("software")) {
    return "Fix a broken dashboard UI card and explain the data flow.";
  }

  if (input.includes("api") || input.includes("backend")) {
    return "Design a simple API endpoint and explain validation, errors, and data flow.";
  }

  if (input.includes("data") || input.includes("analytics")) {
    return "Clean a messy dataset, create three insights, and explain the business takeaway.";
  }

  return "Explain a relevant project using problem, action, result, and learning.";
}

function unique(items: string[]) {
  return Array.from(new Set(items));
}
