import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";

const problems = [
  {
    title: "Students cannot prove skills.",
    description: "Resumes list ability, but students need credible proof-of-work that shows what they can actually do.",
  },
  {
    title: "Employers cannot prove job quality.",
    description: "Internship descriptions often hide mentorship, learning value, stipend clarity, and possible red flags.",
  },
  {
    title: "Universities cannot prove graduate readiness.",
    description: "Course outcomes need clearer links to skills, evidence, and career readiness signals.",
  },
];

const answers = [
  "Can the company be trusted?",
  "Can the student prove their skills?",
  "Is this internship worth applying for?",
];

const modules = [
  {
    name: "Career DNA Onboarding",
    description: "Maps interests, course background, and goals into an early career direction.",
  },
  {
    name: "Proof Passport + Skill Proof-of-Work",
    description: "Turns projects, coursework, and artifacts into a student-owned proof profile.",
  },
  {
    name: "JD X-Ray Scanner",
    description: "Flags risk signals, vague scope, missing stipend details, and unclear learning outcomes.",
  },
  {
    name: "Company Trust DNA Lite",
    description: "Shows mock trust signals and details students should clarify before applying.",
  },
  {
    name: "Internship Value Matrix",
    description: "Scores learning, mentorship, safety, and compensation transparency using rules.",
  },
  {
    name: "ProofPath Score Dashboard",
    description: "Combines career fit, proof strength, readiness, and trust awareness into one view.",
  },
];

const stats = [
  { value: "6", label: "MVP modules" },
  { value: "100%", label: "simulated verification" },
  { value: "28", label: "day hackathon scope" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8faf7] text-ink">
      <section
        className="relative overflow-hidden bg-cover bg-center px-5 py-5 md:px-8"
        style={{ backgroundImage: "url('/images/proofpath-hero.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-ink/20" />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-10">
          <div className="flex min-h-[560px] items-center pb-12 pt-4 md:min-h-[610px] lg:min-h-[660px]">
            <div className="max-w-3xl text-white">
              <p className="inline-flex rounded-lg border border-white/20 bg-white/12 px-3 py-2 text-sm font-semibold backdrop-blur-md">
                Trust companies. Prove skills. Unlock careers.
              </p>
              <h1 className="mt-6 text-5xl font-semibold tracking-normal md:text-7xl">ProofPath</h1>
              <p className="mt-4 text-xl font-medium text-white/86 md:text-2xl">Asia&apos;s Trust-and-Proof Career OS</p>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/76 md:text-lg">
                ProofPath helps students prove skills, understand company trust signals, detect risky internships,
                and make safer career decisions before they apply.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/onboarding"
                  className="rounded-lg bg-citrine px-5 py-3 text-center text-sm font-semibold text-ink shadow-soft transition hover:bg-[#e0b63e]"
                >
                  Start Career DNA
                </Link>
                <Link
                  href="/jd-xray"
                  className="rounded-lg border border-white/28 bg-white/10 px-5 py-3 text-center text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/18"
                >
                  Scan a Job Description
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-white px-5 py-5 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-lg border border-ink/10 bg-mist px-5 py-4">
              <p className="text-2xl font-semibold text-ink">{stat.value}</p>
              <p className="mt-1 text-sm font-medium text-ink/64">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="The Problem"
            title="Career decisions still run on weak proof."
            description="Students, employers, and universities all need clearer evidence before trust can move faster."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {problems.map((problem) => (
              <article key={problem.title} className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
                <div className="h-2 w-12 rounded-lg bg-clay" />
                <h3 className="mt-5 text-xl font-semibold text-ink">{problem.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/68">{problem.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-16 text-white md:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-citrine">The Solution</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal md:text-5xl">
              ProofPath answers the three questions behind a safer internship decision.
            </h2>
            <p className="mt-5 text-base leading-7 text-white/72">
              The MVP uses mock data and rule-based scoring to explain trust and proof signals clearly, without
              claiming real SSM, EPF, SOCSO, LHDN, or university integrations.
            </p>
          </div>
          <div className="grid gap-4">
            {answers.map((answer, index) => (
              <article key={answer} className="rounded-lg border border-white/12 bg-white/8 p-5">
                <p className="text-sm font-semibold text-citrine">Question {index + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-normal">{answer}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="MVP Modules"
              title="A focused Trust-and-Proof Career OS."
              description="Six demo-ready modules keep the product understandable in under 30 seconds while leaving room for future AI and real verification layers."
            />
            <Link
              href="/dashboard"
              className="w-full rounded-lg border border-fern/30 bg-white px-5 py-3 text-center text-sm font-semibold text-fern shadow-soft transition hover:border-fern hover:bg-mist md:w-auto"
            >
              View Score Dashboard
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => (
              <article key={module.name} className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
                <span className="rounded-lg bg-fern/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-fern">
                  MVP
                </span>
                <h3 className="mt-5 text-xl font-semibold text-ink">{module.name}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/68">{module.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 md:px-8 md:pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-lg border border-citrine/30 bg-white p-6 shadow-soft md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Demo Boundary</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-normal text-ink md:text-3xl">
              Simulated verification only.
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-ink/68">
              ProofPath surfaces risk signals, possible red flags, and items students should clarify. The MVP does
              not make legal, fraud, payroll, tax, or official university claims.
            </p>
          </div>
          <Link
            href="/proof-passport"
            className="rounded-lg bg-fern px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#285f42]"
          >
            Explore Proof Passport
          </Link>
        </div>
      </section>
    </main>
  );
}
