"use client";

import { useEffect, useState } from "react";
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
      if (!query.trim()) {
        setError(null);
        setInternshipResults([]);
        setCandidateResults([]);
        setKnowledgeResults([]);
        return;
      }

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

    const timeoutId = window.setTimeout(() => {
      void search();
    }, 350);

    return () => {
      isCancelled = true;
      window.clearTimeout(timeoutId);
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

  const tabIcons: Record<SearchTab, string> = {
    internships: "💼",
    candidates: "👤",
    knowledge: "📚",
  };

  return (
    <PageShell>
      <header className="animate-fade-in grid gap-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-soft md:p-8 lg:grid-cols-[1fr_0.78fr]">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
            <span>🔎</span> {searchMode === "embeddings" ? "Real Semantic Search" : "Mock Semantic Search"}
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Search by meaning, not just keywords.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink/65">
            {searchMode === "embeddings"
              ? "Find internships, anonymous candidates, and JD risk knowledge using real OpenAI embeddings and Supabase pgvector."
              : "Find internships, anonymous candidates, and JD risk knowledge using local mock similarity. This is structured so embeddings and pgvector can replace the scorer later."}
          </p>
        </div>
        <div className="rounded-xl border border-citrine/30 bg-[#fffaf0] p-5">
          <p className="flex items-center gap-2 text-sm font-bold text-clay">
            <span>⚠️</span> MVP boundary
          </p>
          <p className="mt-3 text-sm leading-6 text-ink/65">
            Real embedding search activates only when server-side OpenAI and Supabase environment variables are configured. Otherwise, the page safely falls back to mock local similarity.
          </p>
        </div>
      </header>

      {process.env.NODE_ENV !== "production" && warning ? (
        <section className="animate-fade-in flex items-start gap-3 rounded-xl border border-citrine/30 bg-[#fffaf0] p-4 shadow-soft">
          <span>⚠️</span>
          <p className="text-sm font-semibold leading-6 text-clay">{warning}</p>
        </section>
      ) : null}

      <section className="animate-fade-in rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              onClick={() => switchTab(tab.id)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-fern text-white shadow-[0_2px_10px_rgba(47,111,78,0.25)]"
                  : "bg-mist text-ink/65 hover:bg-fern/10 hover:text-fern"
              }`}
            >
              <span>{tabIcons[tab.id]}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-3 lg:grid-cols-[1fr_auto]">
          <div className="relative">
            <textarea
              id="semantic-search-input"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-h-32 w-full rounded-xl border border-ink/10 bg-mist p-4 text-sm leading-6 outline-none transition focus:border-fern focus:bg-white focus:shadow-[0_0_0_3px_rgba(47,111,78,0.08)] placeholder:text-ink/35"
              placeholder="Describe what you mean..."
            />
            {isSearching && (
              <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-lg bg-fern/10 px-2 py-1">
                <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-fern" style={{ animationDelay: "0ms" }} />
                <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-fern" style={{ animationDelay: "100ms" }} />
                <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-fern" style={{ animationDelay: "200ms" }} />
              </div>
            )}
          </div>
          <button
            id="load-example-search"
            type="button"
            onClick={() => {
              setQuery(activeExample);
              void runSearch(activeTab, activeExample);
            }}
            className="rounded-xl border border-fern/30 bg-white px-5 py-3 text-sm font-bold text-fern transition hover:border-fern hover:bg-fern/5"
          >
            Load Example
          </button>
        </div>

        {error ? (
          <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#fff0ed] p-3">
            <span>⚠️</span>
            <p className="text-sm font-semibold text-clay">{error}</p>
          </div>
        ) : null}

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            id="run-search-btn"
            type="button"
            onClick={() => runSearch()}
            disabled={isSearching || query.trim().length === 0}
            className={`flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition-all ${
              !isSearching && query.trim().length > 0
                ? "bg-fern shadow-[0_4px_14px_rgba(47,111,78,0.25)] hover:bg-[#285f42] hover:-translate-y-0.5"
                : "cursor-not-allowed bg-ink/20"
            }`}
          >
            {isSearching ? (
              <>
                <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Searching...
              </>
            ) : (
              <>🔎 Search</>
            )}
          </button>
          <div className="flex items-center gap-2 rounded-xl bg-mist px-3 py-2">
            <div className={`h-2 w-2 rounded-full ${searchMode === "embeddings" ? "bg-fern" : "bg-citrine"}`} />
            <span className="text-xs font-bold text-ink/55">
              Mode: {searchMode === "embeddings" ? "Real embeddings" : "Mock fallback"}
            </span>
          </div>
        </div>
      </section>

      {activeTab === "internships" ? <InternshipResults results={internshipResults} isSearching={isSearching} /> : null}
      {activeTab === "candidates" ? <CandidateResults results={candidateResults} isSearching={isSearching} /> : null}
      {activeTab === "knowledge" ? <KnowledgeResults results={knowledgeResults} isSearching={isSearching} /> : null}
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

function InternshipResults({ results, isSearching }: { results: InternshipSearchResult[]; isSearching: boolean }) {
  return (
    <section className="animate-fade-in rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
      <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
        <span>💼</span> Internship Results
        {results.length > 0 && <span className="rounded-full bg-fern/10 px-2 py-0.5 text-xs text-fern">{results.length}</span>}
      </p>
      {results.length === 0 && !isSearching ? (
        <EmptyResults message="No internship matches yet. Load the example query or describe the role, support, and risk signals you want to compare." />
      ) : null}
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {results.map((result) => (
          <article key={result.id} className="card-hover rounded-xl border border-ink/10 bg-mist p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">{result.title}</h2>
                <p className="mt-1 text-sm font-semibold text-ink/55">{result.company}</p>
              </div>
              <ScoreBadge label="Match" value={result.semanticMatchScore} />
            </div>
            <p className="mt-4 text-sm leading-6 text-ink/62">{result.description}</p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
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

function CandidateResults({ results, isSearching }: { results: CandidateSearchResult[]; isSearching: boolean }) {
  return (
    <section className="animate-fade-in rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
      <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
        <span>👤</span> Candidate Results
        {results.length > 0 && <span className="rounded-full bg-fern/10 px-2 py-0.5 text-xs text-fern">{results.length}</span>}
      </p>
      {results.length === 0 && !isSearching ? (
        <EmptyResults message="No candidate matches yet. Load the example query or search by proven skills, proof type, and workstyle DNA." />
      ) : null}
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {results.map((result) => (
          <article key={result.id} className="card-hover rounded-xl border border-ink/10 bg-mist p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">{result.anonymousName}</h2>
                <p className="mt-1 text-sm text-ink/55">{result.workstyleDNA}</p>
              </div>
              <ScoreBadge label="Match" value={result.semanticMatchScore} />
            </div>
            <div className="mt-4 grid gap-2.5">
              <MiniMetric label="ProofPath Score" value={`${result.proofPathScore}/100`} />
              <MiniMetric label="Strongest proof" value={result.strongestProof} />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {result.provenSkills.map((skill) => (
                <span key={skill} className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-ink/60 shadow-sm">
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

function KnowledgeResults({ results, isSearching }: { results: KnowledgeSearchResult[]; isSearching: boolean }) {
  return (
    <section className="animate-fade-in rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:p-6">
      <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-fern">
        <span>📚</span> Knowledge Results
        {results.length > 0 && <span className="rounded-full bg-fern/10 px-2 py-0.5 text-xs text-fern">{results.length}</span>}
      </p>
      {results.length === 0 && !isSearching ? (
        <EmptyResults message="No risk knowledge matches yet. Try phrases like unclear responsibilities, mentor signal, or salary transparency." />
      ) : null}
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {results.map((result) => (
          <article key={result.id} className="card-hover rounded-xl border border-ink/10 bg-mist p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-clay">{result.category}</p>
                <h2 className="mt-2 text-xl font-bold">{result.title}</h2>
              </div>
              <ScoreBadge label="Match" value={result.semanticMatchScore} />
            </div>
            <p className="mt-4 rounded-xl bg-white p-4 text-sm leading-6 text-ink/62">{result.matchedContentSnippet}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function EmptyResults({ message }: { message: string }) {
  return (
    <div className="mt-5 flex flex-col items-center gap-3 rounded-xl border border-dashed border-ink/20 bg-mist p-8 text-center">
      <span className="text-3xl">🔎</span>
      <p className="text-sm font-semibold text-ink/60">{message}</p>
    </div>
  );
}

function ScoreBadge({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex-shrink-0 rounded-xl bg-ink px-3 py-2 text-center text-white">
      <p className="text-xl font-bold">{value}</p>
      <p className="text-[10px] font-bold text-white/55">{label}</p>
    </div>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white p-3 shadow-sm">
      <p className="text-[10px] font-bold uppercase tracking-wide text-ink/40">{label}</p>
      <p className="mt-1.5 text-sm font-bold leading-5 text-ink/65">{value}</p>
    </div>
  );
}
