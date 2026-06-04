import { NextResponse } from "next/server";
import { scanJobDescription } from "@/lib/jdScanner";
import type { JDXRayRequest } from "@/types/jd";

export async function POST(request: Request) {
  let body: Partial<JDXRayRequest>;

  try {
    body = (await request.json()) as Partial<JDXRayRequest>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const jobDescription = body.jobDescription?.trim();

  if (!jobDescription) {
    return NextResponse.json({ error: "Job description is required." }, { status: 400 });
  }

  if (jobDescription.length < 40) {
    return NextResponse.json({ error: "Please paste a longer job description for a useful scan." }, { status: 400 });
  }

  return NextResponse.json(scanJobDescription(jobDescription));
}
