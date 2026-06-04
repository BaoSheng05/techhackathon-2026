"use client";

import { useEffect, useState } from "react";
import { ModuleHero } from "@/components/ModuleHero";
import { PageShell } from "@/components/PageShell";
import type {
  CandidateSearchResult,
  InternshipSearchResult,
  KnowledgeSearchResult,
  SearchTab,
  SemanticSearchResponse,
} from "@/types/search";

const tabs: Array<{ id: SearchTab; label: string; example: string }> = [
  {
    id: "internships",
    label: "Search Internships",
    example: "I want a beginner-friendly data internship with mentor support and clear tasks.",
  },
  {
    id: "candidates",
    label: "Search Candidates",
    example: "Find students with Python data cleaning proof and good project explanation.",
  },
  {
    id: "knowledge",
    label: "Search JD Risk Knowledge",
    example: "fast-paced environment with unclear responsibilities",
  },
];

export default function SemanticSearchPage() {
  const [activeTab, setActiveTab] = useState<SearchTab>("internships");
  const [query, setQuery] = useState(tabs[0].example);
  const [internshipResults, setInternshipResults] = useState<InternshipSearchResult[]>([]);
  const [candidateResults, setCandidateResults] = useState<CandidateSearchResult[]>([]);
  const [knowledgeResults, setKnowledgeResults] = useState<KnowledgeSearchResult[]>([]);
  const [searchMode, setSearchMode] = useState<SemanticSearchResponse["mode"]>("mock");
  const [warning, setWarning] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const activeExample = tabs.find((tab) => tab.id === activeTab)?.example ?? "";

  useEffect(() => {
    let isCancelled = false;

    async function search() {
      setIsSearching(true);
      setError(null);

      try {
        const result = await requestSemanticSearch(activeTab, query);
        if (isCancelled) return;
        setSearchMode(result.mode);
        setWarning(result.warning ?? null);
        setInternshipResults(result.internships);
        setCandidateResults(result.candidates);
        setKnowledgeResults(result.knowledge);
      } catch {
        if (!isCancelled) {
          setError("Semantic search could not run. Please try again.");
        }
      } finally {
        if (!isCancelled) {
          setIsSearching(false);
        }
      }
    }

    void search();

    return () => {
      isCancelled = true;
    };
  }, [activeTab, query]);

  function switchTab(tab: SearchTab) {
    setActiveTab(tab);
    setQuery(tabs.find((item) => item.id === tab)?.example ?? "");
  }

  async function runSearch(tab = activeTab, searchQuery = query) {
    setIsSearching(true);
    setError(null);

    try {
      const result = await requestSemanticSearch(tab, searchQuery);
      setSearchMode(result.mode);
      setWarning(result.warning ?? null);
      setInternshipResults(result.internships);
      setCandidateResults(result.candidates);
      setKnowledgeResults(result.knowledge);
    } catch {
      setError("Semantic search could not run. Please try again.");
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <PageShell>
      <ModuleHero
        eyebrow="Mock Semantic Search"
        title="Search by meaning, not just keywords."
        description="Find internships, anonymous candidates, and JD risk knowledge using local mock similarity. This is structured so embeddings and pgvector can replace the scorer later."
        noteTitle="MVP boundary"
        note="Real embedding search activates only when server-side OpenAI and Supabase environment variables are configured. Otherwise, the page safely falls back to mock local similarity."
      />

        {process.env.NODE_ENV !== "production" && warning ? (
          <section className="rounded-lg border border-citrine/30 bg-[#fffaf0] p-4 text-sm font-semibold leading-6 text-clay shadow-soft">
            {warning}
          </section>
        ) : null}

        <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id)}
                className={`rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  activeTab === tab.id ? "bg-fern text-white" : "bg-mist text-ink hover:bg-fern/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_auto]">
            <textarea
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-h-32 w-full rounded-lg border border-ink/10 bg-mist p-4 text-sm leading-6 outline-none focus:border-fern"
              placeholder="Describe what you mean..."
            />
            <button
              type="button"
              onClick={() => setQuery(activeExample)}
              className="rounded-lg border border-fern/30 bg-white px-5 py-3 text-sm font-semibold text-fern"
            >
              Load Example Query
            </button>
          </div>
          {error ? <p className="mt-3 rounded-lg bg-[#fff0ed] p-3 text-sm font-semibold text-clay">{error}</p> : null}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => runSearch()}
              disabled={isSearching}
              className="rounded-lg bg-fern px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285f42] disabled:cursor-not-allowed disabled:bg-ink/25"
            >
              {isSearching ? "Searching..." : "Search"}
            </button>
            <span className="rounded-lg bg-mist px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink/54">
              Mode: {searchMode === "embeddings" ? "Real embeddings" : "Mock fallback"}
            </span>
          </div>
        </section>

        {activeTab === "internships" ? <InternshipResults results={internshipResults} /> : null}
        {activeTab === "candidates" ? <CandidateResults results={candidateResults} /> : null}
        {activeTab === "knowledge" ? <KnowledgeResults results={knowledgeResults} /> : null}
    </PageShell>
  );
}

async function requestSemanticSearch(tab: SearchTab, query: string) {
  const response = await fetch("/api/semantic-search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tab, query }),
  });
  const data = (await response.json()) as SemanticSearchResponse | { error: string };

  if (!response.ok) {
    throw new Error("error" in data ? data.error : "Unable to run semantic search.");
  }

  return data as SemanticSearchResponse;
}

function InternshipResults({ results }: { results: InternshipSearchResult[] }) {
  return (
    <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Internship Results</p>
      {results.length === 0 ? (
        <EmptyResults message="No internship matches yet. Load the example query or describe the role, support, and risk signals you want to compare." />
      ) : null}
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {results.map((result) => (
          <article key={result.id} className="rounded-lg border border-ink/10 bg-mist p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">{result.title}</h2>
                <p className="mt-1 text-sm font-semibold text-ink/58">{result.company}</p>
              </div>
              <ScoreBadge label="Match" value={result.semanticMatchScore} />
            </div>
            <p className="mt-4 text-sm leading-6 text-ink/66">{result.description}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <MiniMetric label="Trust score" value={`${result.trustScore}/100`} />
              <MiniMetric label="JD clarity" value={`${result.jdClarityScore}/100`} />
              <MiniMetric label="Ghost job risk" value={result.ghostJobRisk} />
              <MiniMetric label="Value label" value={result.internshipValueLabel} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CandidateResults({ results }: { results: CandidateSearchResult[] }) {
  return (
    <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Candidate Results</p>
      {results.length === 0 ? (
        <EmptyResults message="No candidate matches yet. Load the example query or search by proven skills, proof type, and workstyle DNA." />
      ) : null}
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {results.map((result) => (
          <article key={result.id} className="rounded-lg border border-ink/10 bg-mist p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">{result.anonymousName}</h2>
                <p className="mt-1 text-sm text-ink/58">{result.workstyleDNA}</p>
              </div>
              <ScoreBadge label="Match" value={result.semanticMatchScore} />
            </div>
            <div className="mt-5 grid gap-3">
              <MiniMetric label="ProofPath Score" value={`${result.proofPathScore}/100`} />
              <MiniMetric label="Strongest proof" value={result.strongestProof} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {result.provenSkills.map((skill) => (
                <span key={skill} className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-ink/66">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function KnowledgeResults({ results }: { results: KnowledgeSearchResult[] }) {
  return (
    <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Knowledge Results</p>
      {results.length === 0 ? (
        <EmptyResults message="No risk knowledge matches yet. Try phrases like unclear responsibilities, mentor signal, or salary transparency." />
      ) : null}
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {results.map((result) => (
          <article key={result.id} className="rounded-lg border border-ink/10 bg-mist p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">{result.category}</p>
                <h2 className="mt-2 text-xl font-semibold">{result.title}</h2>
              </div>
              <ScoreBadge label="Match" value={result.semanticMatchScore} />
            </div>
            <p className="mt-4 rounded-lg bg-white p-4 text-sm leading-6 text-ink/66">{result.matchedContentSnippet}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function EmptyResults({ message }: { message: string }) {
  return (
    <div className="mt-5 rounded-lg border border-dashed border-ink/20 bg-mist p-5">
      <p className="text-sm font-semibold text-ink/70">{message}</p>
    </div>
  );
}

function ScoreBadge({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-ink px-4 py-3 text-center text-white">
      <p className="text-xl font-semibold">{value}</p>
      <p className="text-xs font-semibold text-white/64">{label}</p>
    </div>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">{label}</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-ink/70">{value}</p>
    </div>
  );
}
