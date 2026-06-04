import type {
  CandidateSearchResult,
  InternshipSearchResult,
  KnowledgeChunk,
  KnowledgeSearchResult,
  SearchCandidate,
  SearchInternship,
} from "@/types/search";

export const searchInternships: SearchInternship[] = [
  {
    id: "intern-data-mentor",
    title: "Beginner Data Analyst Intern",
    company: "NovaGrid Analytics",
    description: "Beginner-friendly data internship with mentor support, weekly check-ins, clear dashboard tasks, SQL, spreadsheet cleaning, and monthly allowance.",
    tags: ["data", "beginner", "mentor", "sql", "dashboard", "clear tasks", "paid", "analytics"],
    trustScore: 88,
    jdClarityScore: 86,
    studentFitScore: 82,
    ghostJobRisk: "Low",
    exploitationRisk: "Low",
    internshipValueLabel: "Ideal Internship",
  },
  {
    id: "intern-frontend-dashboard",
    title: "Frontend Dashboard Intern",
    company: "NovaGrid Analytics",
    description: "Build React dashboard modules, fix UI bugs, document component behavior, and explain API data flow with senior engineer guidance.",
    tags: ["frontend", "react", "dashboard", "api", "mentor", "documentation", "software"],
    trustScore: 84,
    jdClarityScore: 80,
    studentFitScore: 78,
    ghostJobRisk: "Low",
    exploitationRisk: "Low",
    internshipValueLabel: "Ideal Internship",
  },
  {
    id: "intern-ai-support",
    title: "AI Support Intern",
    company: "Summit Talent Labs",
    description: "Support AI experiments, clean datasets, evaluate model outputs, and explain confusion matrix results. Training details should be clarified.",
    tags: ["ai", "machine learning", "data cleaning", "model evaluation", "clarify mentor"],
    trustScore: 49,
    jdClarityScore: 62,
    studentFitScore: 72,
    ghostJobRisk: "High",
    exploitationRisk: "Low",
    internshipValueLabel: "High-Risk High-Growth",
  },
  {
    id: "intern-growth-generalist",
    title: "Growth Generalist Intern",
    company: "Orbit Commerce Studio",
    description: "Fast-changing role covering campaign reporting, content, sales support, admin coordination, marketplace data, and ad hoc tasks.",
    tags: ["growth", "marketing", "sales", "admin", "data", "role overload", "ad hoc"],
    trustScore: 61,
    jdClarityScore: 52,
    studentFitScore: 58,
    ghostJobRisk: "Medium",
    exploitationRisk: "Medium",
    internshipValueLabel: "Clarify First",
  },
  {
    id: "intern-backend-api",
    title: "Backend API Intern",
    company: "CloudLane Systems",
    description: "Design simple API endpoints, validate requests, write tests, document error states, and review implementation with a backend mentor.",
    tags: ["backend", "api", "mentor", "testing", "documentation", "software", "clear kpi"],
    trustScore: 76,
    jdClarityScore: 78,
    studentFitScore: 74,
    ghostJobRisk: "Low",
    exploitationRisk: "Low",
    internshipValueLabel: "Ideal Internship",
  },
  {
    id: "intern-operations-safe",
    title: "Operations Documentation Intern",
    company: "HarborOps Studio",
    description: "Document workflows, prepare meeting notes, organize SOPs, and support operations team with clear weekly deliverables.",
    tags: ["operations", "documentation", "safe", "clear tasks", "low growth", "communication"],
    trustScore: 73,
    jdClarityScore: 75,
    studentFitScore: 60,
    ghostJobRisk: "Low",
    exploitationRisk: "Low",
    internshipValueLabel: "Safe but Low Growth",
  },
  {
    id: "intern-urgent-overseas",
    title: "Overseas Business Intern",
    company: "Summit Talent Labs",
    description: "Urgent hiring, high income, no experience needed, overseas travel, passport details, accommodation provided, WhatsApp only, limited slots.",
    tags: ["urgent hiring", "high income", "passport", "whatsapp only", "scam-like", "overseas"],
    trustScore: 35,
    jdClarityScore: 28,
    studentFitScore: 30,
    ghostJobRisk: "High",
    exploitationRisk: "High",
    internshipValueLabel: "Avoid",
  },
  {
    id: "intern-product-research",
    title: "Product Research Intern",
    company: "CivicBridge Labs",
    description: "Interview users, synthesize feedback, write insight reports, and present product recommendations with guidance from a product manager.",
    tags: ["product", "research", "communication", "mentor", "presentation", "user interviews"],
    trustScore: 79,
    jdClarityScore: 77,
    studentFitScore: 71,
    ghostJobRisk: "Low",
    exploitationRisk: "Low",
    internshipValueLabel: "Ideal Internship",
  },
];

export const searchCandidates: SearchCandidate[] = [
  {
    id: "cand-ax19",
    anonymousName: "Anonymous Candidate AX19",
    proofPathScore: 84,
    provenSkills: ["React", "Dashboarding", "GitHub Documentation"],
    strongestProof: "Frontend UI Debugging fingerprint with documented dashboard data flow.",
    workstyleDNA: "Structured Technical Builder",
    bestFitRoles: ["Frontend Dashboard Intern", "Software Intern"],
    summary: "Strong UI proof, dashboard debugging, Git documentation, and clear project explanation.",
  },
  {
    id: "cand-dq42",
    anonymousName: "Anonymous Candidate DQ42",
    proofPathScore: 78,
    provenSkills: ["Python", "SQL", "Data Cleaning"],
    strongestProof: "Python Data Cleaning proof with SQL Insight challenge and basic business explanation.",
    workstyleDNA: "Independent Problem Solver",
    bestFitRoles: ["Data Analyst Intern", "AI Support Intern"],
    summary: "Python, SQL, data cleaning, spreadsheet quality checks, and project explanation evidence.",
  },
  {
    id: "cand-pm07",
    anonymousName: "Anonymous Candidate PM07",
    proofPathScore: 71,
    provenSkills: ["Communication", "Leadership", "Product Thinking"],
    strongestProof: "Project Explanation challenge with user research synthesis.",
    workstyleDNA: "Collaborative Communicator",
    bestFitRoles: ["Product Operations Intern", "UX Research Intern"],
    summary: "Good project storytelling, communication, product framing, and stakeholder-ready summaries.",
  },
  {
    id: "cand-bk31",
    anonymousName: "Anonymous Candidate BK31",
    proofPathScore: 69,
    provenSkills: ["Backend API", "Java", "GitHub Documentation"],
    strongestProof: "Backend API Design challenge covering validation and error states.",
    workstyleDNA: "Independent Problem Solver",
    bestFitRoles: ["Backend API Intern", "QA Engineer Intern"],
    summary: "API design proof, Java basics, documentation, tests, and debugging persistence.",
  },
  {
    id: "cand-ml55",
    anonymousName: "Anonymous Candidate ML55",
    proofPathScore: 75,
    provenSkills: ["Machine Learning", "Python", "Data Cleaning"],
    strongestProof: "Wine quality model evaluation with confusion matrix explanation.",
    workstyleDNA: "Guided Builder",
    bestFitRoles: ["AI Support Intern", "Data Preparation Intern"],
    summary: "Machine learning coursework, model evaluation, feature selection, and data cleaning proof.",
  },
  {
    id: "cand-cm88",
    anonymousName: "Anonymous Candidate CM88",
    proofPathScore: 73,
    provenSkills: ["Communication", "GitHub Documentation", "Presentation Storytelling"],
    strongestProof: "Recorded project demo explaining problem, action, result, and learning.",
    workstyleDNA: "Cross-Functional Adapter",
    bestFitRoles: ["Product Intern", "Business Analyst Intern"],
    summary: "Strong explanation, stakeholder communication, documentation, and portfolio presentation proof.",
  },
];

export const knowledgeChunks: KnowledgeChunk[] = [
  {
    id: "knowledge-red-flags",
    title: "Internship Red Flags",
    category: "Risk Signals",
    content: "Possible red flags include vague scope, no mentor, missing stipend, excessive ad hoc duties, weekend expectations, and unclear deliverables.",
    tags: ["red flags", "vague", "mentor", "stipend", "ad hoc"],
  },
  {
    id: "knowledge-scam-signals",
    title: "Scam-like Job Signals",
    category: "Risk Signals",
    content: "Scam-like risk signals may include urgent hiring, high income claims, no experience needed, passport requests, WhatsApp-only communication, and limited slots.",
    tags: ["scam-like", "urgent hiring", "passport", "whatsapp only", "limited slots"],
  },
  {
    id: "knowledge-kpi-clarity",
    title: "KPI Clarity",
    category: "JD Quality",
    content: "Clear KPIs mention deliverables, expected output, month 1 goals, month 3 goals, targets, or measurable outcomes.",
    tags: ["kpi", "deliverables", "month 1", "month 3", "expected output"],
  },
  {
    id: "knowledge-mentor-signal",
    title: "Mentor Signal",
    category: "Learning Value",
    content: "Mentor signal improves internship quality when a supervisor, senior engineer, training plan, guidance, or weekly check-in is clearly named.",
    tags: ["mentor", "supervisor", "training", "guidance", "weekly check-in"],
  },
  {
    id: "knowledge-salary-transparency",
    title: "Salary Transparency",
    category: "Trust Signals",
    content: "Salary transparency means the JD clearly states stipend, allowance, monthly allowance, paid internship terms, or RM amount.",
    tags: ["salary", "stipend", "allowance", "paid internship", "RM"],
  },
  {
    id: "knowledge-role-overload",
    title: "Role Overload",
    category: "JD Risk",
    content: "Role overload appears when one internship combines coding, design, marketing, sales, admin, and data work without clear priorities.",
    tags: ["role overload", "coding", "design", "marketing", "sales", "admin", "data"],
  },
  {
    id: "knowledge-fast-paced",
    title: "Fast-paced Environment Translation",
    category: "Reality Translation",
    content: "Fast-paced environment may mean tasks change quickly and guidance may be limited. Students should ask how priorities are set.",
    tags: ["fast-paced environment", "unclear responsibilities", "guidance", "priorities"],
  },
  {
    id: "knowledge-data-driven",
    title: "Data-driven Decision Making Translation",
    category: "Reality Translation",
    content: "Assist in data-driven decision making may involve cleaning spreadsheets, preparing charts, and summarizing metrics, not necessarily machine learning.",
    tags: ["data-driven", "spreadsheets", "charts", "metrics", "machine learning"],
  },
  {
    id: "knowledge-mentor-questions",
    title: "Questions About Mentor Support",
    category: "Questions",
    content: "Students should ask who supervises the intern, how often check-ins happen, and what support exists when tasks are unclear.",
    tags: ["questions", "mentor", "check-ins", "support", "unclear tasks"],
  },
  {
    id: "knowledge-portfolio-proof",
    title: "Portfolio Evidence",
    category: "Proof",
    content: "Strong internships produce portfolio evidence such as dashboards, documented features, cleaned datasets, project demos, or insight reports.",
    tags: ["portfolio", "proof", "dashboard", "documented features", "insight reports"],
  },
];

const semanticAliases: Record<string, string[]> = {
  beginner: ["junior", "foundation", "starter", "guided", "entry"],
  friendly: ["support", "mentor", "guidance", "training", "clear"],
  mentor: ["supervisor", "senior", "guidance", "check-in", "training"],
  support: ["guidance", "mentor", "supervisor", "help"],
  clear: ["specific", "defined", "deliverable", "kpi", "expected", "clarity"],
  tasks: ["scope", "deliverables", "responsibilities", "output"],
  data: ["analytics", "sql", "spreadsheet", "dashboard", "metrics", "cleaning"],
  python: ["data cleaning", "automation", "script", "analysis"],
  candidate: ["student", "talent", "profile"],
  proof: ["fingerprint", "evidence", "project", "portfolio", "challenge"],
  explanation: ["presentation", "storytelling", "communication", "demo"],
  risk: ["red flag", "scam-like", "exploitation", "caution"],
  responsibilities: ["tasks", "scope", "role", "duties"],
};

export function searchMockInternships(query: string): InternshipSearchResult[] {
  return searchInternships
    .map((internship) => {
      const semanticMatchScore = mockSemanticSimilarity(query, [
        internship.title,
        internship.company,
        internship.description,
        internship.tags.join(" "),
        internship.internshipValueLabel,
      ]);
      const riskPenalty = (internship.ghostJobRisk === "High" ? 18 : internship.ghostJobRisk === "Medium" ? 8 : 0) +
        (internship.exploitationRisk === "High" ? 18 : internship.exploitationRisk === "Medium" ? 8 : 0);
      const rankingScore = clamp(
        Math.round(semanticMatchScore * 0.42 + internship.trustScore * 0.18 + internship.jdClarityScore * 0.18 + internship.studentFitScore * 0.14 - riskPenalty),
      );

      return {
        ...internship,
        semanticMatchScore,
        rankingScore,
      };
    })
    .sort((a, b) => b.rankingScore - a.rankingScore);
}

export function searchMockCandidates(query: string): CandidateSearchResult[] {
  return searchCandidates
    .map((candidate) => ({
      ...candidate,
      semanticMatchScore: mockSemanticSimilarity(query, [
        candidate.anonymousName,
        candidate.provenSkills.join(" "),
        candidate.strongestProof,
        candidate.workstyleDNA,
        candidate.bestFitRoles.join(" "),
        candidate.summary,
      ]),
    }))
    .sort((a, b) => b.semanticMatchScore + b.proofPathScore * 0.15 - (a.semanticMatchScore + a.proofPathScore * 0.15));
}

export function searchMockKnowledge(query: string): KnowledgeSearchResult[] {
  return knowledgeChunks
    .map((chunk) => ({
      ...chunk,
      matchedContentSnippet: makeSnippet(chunk.content, query),
      semanticMatchScore: mockSemanticSimilarity(query, [chunk.title, chunk.category, chunk.content, chunk.tags.join(" ")]),
    }))
    .sort((a, b) => b.semanticMatchScore - a.semanticMatchScore);
}

export function mockSemanticSimilarity(query: string, documents: string[]) {
  const queryTokens = expandTokens(tokenize(query));
  const documentTokens = expandTokens(tokenize(documents.join(" ")));

  if (queryTokens.size === 0 || documentTokens.size === 0) return 0;

  const overlap = Array.from(queryTokens).filter((token) => documentTokens.has(token)).length;
  const coverage = overlap / queryTokens.size;
  const density = overlap / Math.max(documentTokens.size, 1);
  const phraseBoost = documents.some((document) => document.toLowerCase().includes(query.toLowerCase().trim())) ? 18 : 0;

  return clamp(Math.round(coverage * 78 + density * 18 + phraseBoost));
}

function makeSnippet(content: string, query: string) {
  const queryTokens = tokenize(query);
  const firstMatch = queryTokens.find((token) => content.toLowerCase().includes(token));

  if (!firstMatch) return content.length > 150 ? `${content.slice(0, 150)}...` : content;

  const index = content.toLowerCase().indexOf(firstMatch);
  const start = Math.max(0, index - 45);
  const end = Math.min(content.length, index + 115);
  const prefix = start > 0 ? "..." : "";
  const suffix = end < content.length ? "..." : "";

  return `${prefix}${content.slice(start, end)}${suffix}`;
}

function tokenize(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 2 && !["with", "and", "for", "the", "that", "this", "from", "into"].includes(token));
}

function expandTokens(tokens: string[]) {
  const expanded = new Set(tokens);

  for (const token of tokens) {
    for (const alias of semanticAliases[token] ?? []) {
      for (const aliasToken of tokenize(alias)) {
        expanded.add(aliasToken);
      }
    }
  }

  return expanded;
}

function clamp(value: number) {
  return Math.max(0, Math.min(100, value));
}
