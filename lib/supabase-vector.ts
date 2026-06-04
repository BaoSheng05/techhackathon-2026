import type {
  CandidateSearchResult,
  InternshipSearchResult,
  KnowledgeSearchResult,
} from "@/types/search";

type SupabaseJobMatch = {
  id: string;
  title: string;
  company: string;
  description: string;
  tags: string[];
  trust_score: number;
  jd_clarity_score: number;
  student_fit_score: number;
  ghost_job_risk: "Low" | "Medium" | "High";
  exploitation_risk: "Low" | "Medium" | "High";
  internship_value_label: string;
  semantic_match_score: number;
};

type SupabaseCandidateMatch = {
  id: string;
  anonymous_name: string;
  proof_path_score: number;
  proven_skills: string[];
  strongest_proof: string;
  workstyle_dna: string;
  best_fit_roles: string[];
  summary: string;
  semantic_match_score: number;
};

type SupabaseKnowledgeMatch = {
  id: string;
  title: string;
  category: string;
  content: string;
  tags: string[];
  matched_content_snippet?: string;
  semantic_match_score: number;
};

export function hasSupabaseVectorConfig() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export async function matchJobs(queryEmbedding: number[], matchCount = 8): Promise<InternshipSearchResult[]> {
  const rows = await callSupabaseRpc<SupabaseJobMatch>("match_jobs", {
    query_embedding: queryEmbedding,
    match_count: matchCount,
  });

  return rows.map((row) => {
    const riskPenalty = (row.ghost_job_risk === "High" ? 18 : row.ghost_job_risk === "Medium" ? 8 : 0) +
      (row.exploitation_risk === "High" ? 18 : row.exploitation_risk === "Medium" ? 8 : 0);
    const semanticMatchScore = toScore(row.semantic_match_score);

    return {
      id: row.id,
      title: row.title,
      company: row.company,
      description: row.description,
      tags: row.tags,
      trustScore: row.trust_score,
      jdClarityScore: row.jd_clarity_score,
      studentFitScore: row.student_fit_score,
      ghostJobRisk: row.ghost_job_risk,
      exploitationRisk: row.exploitation_risk,
      internshipValueLabel: row.internship_value_label,
      semanticMatchScore,
      rankingScore: Math.max(
        0,
        Math.min(
          100,
          Math.round(semanticMatchScore * 0.42 + row.trust_score * 0.18 + row.jd_clarity_score * 0.18 + row.student_fit_score * 0.14 - riskPenalty),
        ),
      ),
    };
  });
}

export async function matchCandidates(queryEmbedding: number[], matchCount = 6): Promise<CandidateSearchResult[]> {
  const rows = await callSupabaseRpc<SupabaseCandidateMatch>("match_candidates", {
    query_embedding: queryEmbedding,
    match_count: matchCount,
  });

  return rows.map((row) => ({
    id: row.id,
    anonymousName: row.anonymous_name,
    proofPathScore: row.proof_path_score,
    provenSkills: row.proven_skills,
    strongestProof: row.strongest_proof,
    workstyleDNA: row.workstyle_dna,
    bestFitRoles: row.best_fit_roles,
    summary: row.summary,
    semanticMatchScore: toScore(row.semantic_match_score),
  }));
}

export async function matchKnowledgeChunks(queryEmbedding: number[], matchCount = 10): Promise<KnowledgeSearchResult[]> {
  const rows = await callSupabaseRpc<SupabaseKnowledgeMatch>("match_knowledge_chunks", {
    query_embedding: queryEmbedding,
    match_count: matchCount,
  });

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    content: row.content,
    tags: row.tags,
    matchedContentSnippet: row.matched_content_snippet ?? row.content.slice(0, 150),
    semanticMatchScore: toScore(row.semantic_match_score),
  }));
}

async function callSupabaseRpc<T>(functionName: string, body: Record<string, unknown>): Promise<T[]> {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required for vector search.");
  }

  const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/${functionName}`, {
    method: "POST",
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Supabase RPC ${functionName} failed with ${response.status}.`);
  }

  return (await response.json()) as T[];
}

function toScore(similarity: number) {
  return Math.max(0, Math.min(100, Math.round(similarity * 100)));
}
