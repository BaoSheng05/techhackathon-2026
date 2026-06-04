import { generateEmbedding, hasOpenAIEmbeddingsConfig } from "@/lib/embeddings";
import {
  searchMockCandidates,
  searchMockInternships,
  searchMockKnowledge,
} from "@/lib/semantic-search";
import {
  hasSupabaseVectorConfig,
  matchCandidates,
  matchJobs,
  matchKnowledgeChunks,
} from "@/lib/supabase-vector";
import type { SearchTab, SemanticSearchResponse } from "@/types/search";

const missingEnvWarning =
  "Development fallback: OPENAI_API_KEY, SUPABASE_URL, or SUPABASE_SERVICE_ROLE_KEY is missing, so ProofPath is using mock semantic search.";

export async function runSemanticSearch(tab: SearchTab, query: string): Promise<SemanticSearchResponse> {
  if (!hasOpenAIEmbeddingsConfig() || !hasSupabaseVectorConfig()) {
    return mockSearchResponse(tab, query, missingEnvWarning);
  }

  try {
    const queryEmbedding = await generateEmbedding(query);

    if (tab === "internships") {
      return {
        mode: "embeddings",
        internships: await matchJobs(queryEmbedding),
        candidates: [],
        knowledge: [],
      };
    }

    if (tab === "candidates") {
      return {
        mode: "embeddings",
        internships: [],
        candidates: await matchCandidates(queryEmbedding),
        knowledge: [],
      };
    }

    return {
      mode: "embeddings",
      internships: [],
      candidates: [],
      knowledge: await matchKnowledgeChunks(queryEmbedding),
    };
  } catch {
    return mockSearchResponse(
      tab,
      query,
      "Development fallback: real embedding search failed, so ProofPath returned mock semantic search results.",
    );
  }
}

function mockSearchResponse(tab: SearchTab, query: string, warning?: string): SemanticSearchResponse {
  return {
    mode: "mock",
    warning,
    internships: tab === "internships" ? searchMockInternships(query) : [],
    candidates: tab === "candidates" ? searchMockCandidates(query) : [],
    knowledge: tab === "knowledge" ? searchMockKnowledge(query) : [],
  };
}
