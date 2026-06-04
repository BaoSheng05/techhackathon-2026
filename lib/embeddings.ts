const OPENAI_EMBEDDING_MODEL = "text-embedding-3-small";
const OPENAI_EMBEDDINGS_URL = "https://api.openai.com/v1/embeddings";

type OpenAIEmbeddingResponse = {
  data: Array<{
    embedding: number[];
    index: number;
  }>;
};

export function hasOpenAIEmbeddingsConfig() {
  return Boolean(process.env.OPENAI_API_KEY);
}

export async function generateEmbedding(input: string) {
  const [embedding] = await generateEmbeddings([input]);
  return embedding;
}

export async function generateEmbeddings(inputs: string[]) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is required to generate embeddings.");
  }

  const response = await fetch(OPENAI_EMBEDDINGS_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: OPENAI_EMBEDDING_MODEL,
      input: inputs,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI embeddings request failed with ${response.status}.`);
  }

  const json = (await response.json()) as OpenAIEmbeddingResponse;
  return json.data.sort((a, b) => a.index - b.index).map((item) => item.embedding);
}

export function textForJobEmbedding(input: {
  title: string;
  company: string;
  description: string;
  tags: string[];
  internshipValueLabel: string;
}) {
  return [input.title, input.company, input.description, input.tags.join(", "), input.internshipValueLabel].join("\n");
}

export function textForCandidateEmbedding(input: {
  anonymousName: string;
  provenSkills: string[];
  strongestProof: string;
  workstyleDNA: string;
  bestFitRoles: string[];
  summary: string;
}) {
  return [
    input.anonymousName,
    input.provenSkills.join(", "),
    input.strongestProof,
    input.workstyleDNA,
    input.bestFitRoles.join(", "),
    input.summary,
  ].join("\n");
}

export function textForKnowledgeEmbedding(input: {
  title: string;
  category: string;
  content: string;
  tags: string[];
}) {
  return [input.title, input.category, input.content, input.tags.join(", ")].join("\n");
}
