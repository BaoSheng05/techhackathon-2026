import { NextResponse } from "next/server";
import { runSemanticSearch } from "@/lib/semantic-search-server";
import type { SearchTab, SemanticSearchRequest } from "@/types/search";

const validTabs = new Set<SearchTab>(["internships", "candidates", "knowledge"]);

export async function POST(request: Request) {
  let body: Partial<SemanticSearchRequest>;

  try {
    body = (await request.json()) as Partial<SemanticSearchRequest>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const tab = body.tab;
  const query = body.query?.trim();

  if (!tab || !validTabs.has(tab)) {
    return NextResponse.json({ error: "A valid search tab is required." }, { status: 400 });
  }

  if (!query) {
    return NextResponse.json({ error: "Search query is required." }, { status: 400 });
  }

  return NextResponse.json(await runSemanticSearch(tab, query));
}
