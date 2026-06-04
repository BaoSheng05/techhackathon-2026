export type SearchTab = "internships" | "candidates" | "knowledge";

export type SemanticSearchMode = "mock" | "embeddings";

export type SearchInternship = {
  id: string;
  title: string;
  company: string;
  description: string;
  tags: string[];
  trustScore: number;
  jdClarityScore: number;
  studentFitScore: number;
  ghostJobRisk: "Low" | "Medium" | "High";
  exploitationRisk: "Low" | "Medium" | "High";
  internshipValueLabel: string;
};

export type SearchCandidate = {
  id: string;
  anonymousName: string;
  proofPathScore: number;
  provenSkills: string[];
  strongestProof: string;
  workstyleDNA: string;
  bestFitRoles: string[];
  summary: string;
};

export type KnowledgeChunk = {
  id: string;
  title: string;
  category: string;
  content: string;
  tags: string[];
};

export type InternshipSearchResult = SearchInternship & {
  semanticMatchScore: number;
  rankingScore: number;
};

export type CandidateSearchResult = SearchCandidate & {
  semanticMatchScore: number;
};

export type KnowledgeSearchResult = KnowledgeChunk & {
  matchedContentSnippet: string;
  semanticMatchScore: number;
};

export type SemanticSearchRequest = {
  tab: SearchTab;
  query: string;
};

export type SemanticSearchResponse = {
  mode: SemanticSearchMode;
  warning?: string;
  internships: InternshipSearchResult[];
  candidates: CandidateSearchResult[];
  knowledge: KnowledgeSearchResult[];
};
