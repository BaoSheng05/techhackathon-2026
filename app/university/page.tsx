"use client";

import { useMemo, useState } from "react";
import { ModuleHero } from "@/components/ModuleHero";
import { PageShell } from "@/components/PageShell";

type CourseProof = {
  course: string;
  assignment: string;
  careerProof: string[];
  suitableRoles: string[];
  suggestedProofBadge: string;
};

type ExtractedProof = {
  detectedSkills: string[];
  proofType: string;
  suitableRoles: string[];
  missingProof: string[];
};

const courseProofs: CourseProof[] = [
  {
    course: "Data Analytics",
    assignment: "Wine Quality Prediction",
    careerProof: ["Data cleaning", "Feature selection", "Model evaluation", "Confusion matrix explanation"],
    suitableRoles: ["Data Analyst Intern", "AI Support Intern"],
    suggestedProofBadge: "Verified Data Cleaning Proof",
  },
  {
    course: "Software Engineering",
    assignment: "Sprint-based Issue Tracker",
    careerProof: ["Frontend implementation", "API integration", "Git workflow", "Bug triage"],
    suitableRoles: ["Software Engineer Intern", "Frontend Developer Intern"],
    suggestedProofBadge: "Verified Product Build Proof",
  },
  {
    course: "Database Systems",
    assignment: "SQL Dashboard Project",
    careerProof: ["SQL joins", "Schema design", "Query optimization", "Dashboard explanation"],
    suitableRoles: ["Data Analyst Intern", "BI Intern"],
    suggestedProofBadge: "Verified SQL Insight Proof",
  },
];

const cohortMetrics = [
  { label: "Coding Proof", value: 78 },
  { label: "Data Proof", value: 62 },
  { label: "Deployment Proof", value: 28 },
  { label: "Communication Proof", value: 41 },
  { label: "Public Portfolio Evidence", value: 35 },
];

const sprintPlan = [
  "Day 1: Understand dataset",
  "Day 2: Write SQL queries",
  "Day 3: Clean data",
  "Day 4: Build dashboard",
  "Day 5: Explain insights",
  "Day 6: Record presentation",
  "Day 7: Submit Proof Passport evidence",
];

const exampleAssignment =
  "Students build a wine quality prediction project, clean missing values, compare models, explain a confusion matrix, and present insights in a short recorded demo.";

export default function UniversityPage() {
  const [assignmentInput, setAssignmentInput] = useState(exampleAssignment);
  const extractedProof = useMemo(() => extractAssignmentProof(assignmentInput), [assignmentInput]);

  return (
    <PageShell>
      <ModuleHero
        eyebrow="University Dashboard"
        title="Turn academic learning into career proof."
        description="A university partnership demo showing how courses, assignments, badges, cohort analytics, and micro-proof sprints can improve employability measurement."
        noteTitle="Roadmap demo only"
        note="This page uses mock university data only. It does not connect to real university systems, student records, LMS platforms, or official verification APIs."
      />

        <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Course-to-Career Compiler</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-normal">Map assignments into employability proof</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {courseProofs.map((course) => (
              <CourseCard key={course.course} course={course} />
            ))}
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Assignment Proof Extractor</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-normal">Paste assignment or project description</h2>
            <textarea
              value={assignmentInput}
              onChange={(event) => setAssignmentInput(event.target.value)}
              className="mt-5 min-h-52 w-full rounded-lg border border-ink/10 bg-mist p-4 text-sm leading-6 outline-none focus:border-fern"
            />
            <button
              type="button"
              onClick={() => setAssignmentInput(exampleAssignment)}
              className="mt-4 rounded-lg border border-fern/30 bg-white px-4 py-2 text-sm font-semibold text-fern"
            >
              Load demo assignment
            </button>
          </article>

          <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Extractor Output</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <OutputBlock title="Detected skills" items={extractedProof.detectedSkills} />
              <OutputBlock title="Suitable roles" items={extractedProof.suitableRoles} />
              <OutputBlock title="Proof type" items={[extractedProof.proofType]} />
              <OutputBlock title="Missing proof" items={extractedProof.missingProof} tone="risk" />
            </div>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <article className="rounded-lg border border-citrine/30 bg-[#fffaf0] p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Mock University Proof Badge</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-normal">Simulated Data Cleaning Proof</h2>
            <div className="mt-5 grid gap-4">
              <BadgeFact label="Issued by" value="Mock University School of Computing" />
              <BadgeFact label="Evidence" value="Wine Quality Dataset Project" />
              <div className="rounded-lg bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">Simulated skill evidence</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Missing value handling", "Model comparison", "Confusion matrix explanation"].map((skill) => (
                    <span key={skill} className="rounded-lg bg-mist px-3 py-2 text-sm font-semibold text-ink/70">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-ink/60">
              Mock badge for partnership storytelling. It is not connected to a real university verification system.
            </p>
          </article>

          <article className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Cohort Weakness Radar</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-normal">Employability proof coverage</h2>
            <div className="mt-6 grid gap-4">
              {cohortMetrics.map((metric) => (
                <CohortMetric key={metric.label} label={metric.label} value={metric.value} />
              ))}
            </div>
          </article>
        </section>

        <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft md:p-6">
          <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">Micro-Proof Sprint</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal">SQL Dashboard Sprint</h2>
              <p className="mt-4 text-sm leading-6 text-ink/64">
                A seven-day sprint that converts a course project into Proof Passport evidence students can show to
                employers.
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {sprintPlan.map((day) => (
                <div key={day} className="rounded-lg bg-mist p-4 text-sm font-semibold leading-6 text-ink/70">
                  {day}
                </div>
              ))}
            </div>
          </div>
        </section>
    </PageShell>
  );
}

function CourseCard({ course }: { course: CourseProof }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-mist p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-fern">{course.course}</p>
      <h3 className="mt-3 text-xl font-semibold">{course.assignment}</h3>
      <OutputBlock className="mt-4" title="Career proof" items={course.careerProof} />
      <OutputBlock className="mt-4" title="Suitable roles" items={course.suitableRoles} />
      <div className="mt-4 rounded-lg bg-ink p-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-citrine">Suggested Proof Badge</p>
        <p className="mt-2 text-sm font-semibold leading-6">{course.suggestedProofBadge}</p>
      </div>
    </article>
  );
}

function OutputBlock({
  title,
  items,
  className = "",
  tone = "normal",
}: {
  title: string;
  items: string[];
  className?: string;
  tone?: "normal" | "risk";
}) {
  const backgroundClass = tone === "risk" ? "bg-[#fff0ed]" : "bg-white";

  return (
    <div className={`rounded-lg ${backgroundClass} p-4 ${className}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${tone === "risk" ? "text-clay" : "text-ink/48"}`}>
        {title}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-lg bg-mist px-3 py-2 text-xs font-semibold text-ink/68">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function BadgeFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/48">{label}</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-ink/72">{value}</p>
    </div>
  );
}

function CohortMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-mist p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">{label}</p>
        <span className="text-sm font-semibold text-ink/62">{value}%</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-white">
        <div className={`h-2 rounded-full ${value >= 60 ? "bg-fern" : value >= 40 ? "bg-citrine" : "bg-clay"}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function extractAssignmentProof(input: string): ExtractedProof {
  const text = input.toLowerCase();
  const detectedSkills = [
    text.includes("clean") || text.includes("missing") ? "Data cleaning" : null,
    text.includes("model") || text.includes("prediction") ? "Model evaluation" : null,
    text.includes("confusion") ? "Confusion matrix explanation" : null,
    text.includes("sql") || text.includes("query") ? "SQL querying" : null,
    text.includes("dashboard") ? "Dashboard building" : null,
    text.includes("present") || text.includes("demo") ? "Presentation storytelling" : null,
  ].filter(Boolean) as string[];
  const suitableRoles = text.includes("dashboard")
    ? ["Data Analyst Intern", "BI Intern"]
    : text.includes("model") || text.includes("prediction")
      ? ["Data Analyst Intern", "AI Support Intern"]
      : ["Software Intern", "Product Operations Intern"];
  const missingProof = [
    text.includes("github") ? null : "Public GitHub or portfolio link",
    text.includes("metric") || text.includes("accuracy") ? null : "Quantified result metric",
    text.includes("reflection") ? null : "Short reflection on trade-offs",
  ].filter(Boolean) as string[];

  return {
    detectedSkills: detectedSkills.length > 0 ? detectedSkills : ["Problem solving", "Technical communication"],
    proofType: text.includes("dashboard") ? "Portfolio dashboard proof" : text.includes("model") ? "Academic ML project proof" : "Course assignment proof",
    suitableRoles,
    missingProof,
  };
}
