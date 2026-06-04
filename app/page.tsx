import Link from "next/link";
import { DecisionTheater } from "@/components/DecisionTheater";
import { SectionHeader } from "@/components/SectionHeader";

const problems = [
  {
    icon: "🎓",
    title: "Students cannot prove skills.",
    description: "Resumes list ability, but students need credible proof-of-work that shows what they can actually do.",
  },
  {
    icon: "💼",
    title: "Employers cannot prove job quality.",
    description: "Internship descriptions often hide mentorship, learning value, stipend clarity, and possible red flags.",
  },
  {
    icon: "🏛️",
    title: "Universities cannot prove graduate readiness.",
    description: "Course outcomes need clearer links to skills, evidence, and career readiness signals.",
  },
];

const answers = [
  { icon: "🏢", text: "Can the company be trusted?", href: "/company-trust", cta: "Check Trust DNA" },
  { icon: "🪪", text: "Can the student prove their skills?", href: "/proof-passport", cta: "View Proof Passport" },
  { icon: "📈", text: "Is this internship worth applying for?", href: "/value-matrix", cta: "Open Value Matrix" },
];

const modules = [
  {
    icon: "🧬",
    name: "Career DNA Onboarding",
    description: "Maps interests, course background, and goals into an early career direction.",
    href: "/onboarding",
    badge: "Start here",
    color: "fern",
  },
  {
    icon: "🪪",
    name: "Proof Passport",
    description: "Turns projects, coursework, and artifacts into a student-owned proof profile.",
    href: "/proof-passport",
    badge: "Core",
    color: "fern",
  },
  {
    icon: "🔍",
    name: "JD X-Ray Scanner",
    description: "Flags risk signals, vague scope, missing stipend details, and unclear learning outcomes.",
    href: "/jd-xray",
    badge: "Core",
    color: "fern",
  },
  {
    icon: "🏢",
    name: "Company Trust DNA",
    description: "Shows mock trust signals and details students should clarify before applying.",
    href: "/company-trust",
    badge: "Core",
    color: "fern",
  },
  {
    icon: "📈",
    name: "Internship Value Matrix",
    description: "Scores learning, mentorship, safety, and compensation transparency using rules.",
    href: "/value-matrix",
    badge: "Core",
    color: "fern",
  },
  {
    icon: "📊",
    name: "ProofPath Score Dashboard",
    description: "Combines career fit, proof strength, readiness, and trust awareness into one view.",
    href: "/dashboard",
    badge: "Core",
    color: "fern",
  },
];

const stats = [
  { value: "6", label: "MVP modules", icon: "🧩" },
  { value: "100%", label: "simulated verification", icon: "🔒" },
  { value: "28", label: "day hackathon scope", icon: "📅" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8faf7] text-ink">
      {/* Hero Section */}
      <section
        className="relative overflow-hidden bg-cover bg-center px-5 py-5 md:px-8"
        style={{ backgroundImage: "url('/images/proofpath-hero.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/20" />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-10">
          <div className="flex min-h-[580px] items-center pb-12 pt-4 md:min-h-[640px] lg:min-h-[700px]">
            <div className="max-w-3xl text-white">
              <p className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/12 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                <span>🚀</span>
                Trust companies. Prove skills. Unlock careers.
              </p>
              <h1 className="mt-6 text-5xl font-bold tracking-tight md:text-7xl">ProofPath</h1>
              <p className="mt-3 text-xl font-medium text-white/80 md:text-2xl">
                Asia&apos;s Trust-and-Proof Career OS
              </p>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
                ProofPath helps students prove skills, understand company trust signals, detect risky internships,
                and make safer career decisions before they apply.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/onboarding"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-citrine px-6 py-3.5 text-sm font-bold text-ink shadow-[0_4px_20px_rgba(212,167,44,0.35)] transition-all hover:bg-[#e0b63e] hover:shadow-[0_6px_28px_rgba(212,167,44,0.45)] hover:-translate-y-0.5"
                >
                  <span>🧬</span>
                  Start Career DNA
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
                <Link
                  href="/jd-xray"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/12 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/20 hover:-translate-y-0.5"
                >
                  <span>🔍</span>
                  Scan a Job Description
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-b border-ink/8 bg-white px-5 py-5 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4 rounded-xl border border-ink/8 bg-mist px-5 py-4 transition hover:border-fern/20">
              <span className="text-2xl">{stat.icon}</span>
              <div>
                <p className="text-2xl font-bold text-ink">{stat.value}</p>
                <p className="mt-0.5 text-sm font-medium text-ink/58">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <DecisionTheater />

      {/* The Problem */}
      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="The Problem"
            title="Career decisions still run on weak proof."
            description="Students, employers, and universities all need clearer evidence before trust can move faster."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {problems.map((problem) => (
              <article key={problem.title} className="card-hover rounded-xl border border-ink/10 bg-white p-6 shadow-soft">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-clay/10 text-2xl">
                  {problem.icon}
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink">{problem.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/65">{problem.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="bg-ink px-5 py-16 text-white md:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-citrine">The Solution</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
              ProofPath answers the three questions behind a safer internship decision.
            </h2>
            <p className="mt-5 text-base leading-7 text-white/68">
              The MVP uses mock data and rule-based scoring to explain trust and proof signals clearly, without
              claiming real SSM, EPF, SOCSO, LHDN, or university integrations.
            </p>
          </div>
          <div className="grid gap-4">
            {answers.map((answer, index) => (
              <Link
                key={answer.text}
                href={answer.href}
                className="group rounded-xl border border-white/12 bg-white/8 p-5 transition-all hover:border-white/25 hover:bg-white/14"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-xl">{answer.icon}</span>
                    <div>
                      <p className="text-sm font-bold text-citrine">Question {index + 1}</p>
                      <h3 className="mt-1.5 text-xl font-bold tracking-tight">{answer.text}</h3>
                    </div>
                  </div>
                  <span className="mt-1 flex-shrink-0 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/75 transition group-hover:bg-citrine group-hover:text-ink group-hover:border-citrine">
                    {answer.cta} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MVP Modules */}
      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="MVP Modules"
              title="A focused Trust-and-Proof Career OS."
              description="Six demo-ready modules keep the product understandable while leaving room for future AI and real verification layers."
            />
            <Link
              href="/dashboard"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-fern/30 bg-white px-5 py-3 text-sm font-bold text-fern shadow-soft transition hover:border-fern hover:bg-mist md:w-auto"
            >
              <span>📊</span>
              View Score Dashboard
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3 animate-children">
            {modules.map((module) => (
              <Link key={module.name} href={module.href} className="group card-hover block rounded-xl border border-ink/10 bg-white p-6 shadow-soft transition-all hover:border-fern/25">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-fern/10 text-2xl transition group-hover:bg-fern/15">
                    {module.icon}
                  </div>
                  <span className="rounded-lg bg-fern/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-fern">
                    {module.badge}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink transition group-hover:text-fern">{module.name}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/65">{module.description}</p>
                <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-fern opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5">
                  Open module
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Boundary CTA */}
      <section className="px-5 pb-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-2xl border border-citrine/25 bg-white p-6 shadow-soft md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">⚠️</span>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">Demo Boundary</p>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink md:text-3xl">
              Simulated verification only.
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-ink/65">
              ProofPath surfaces risk signals, possible red flags, and items students should clarify. The MVP does
              not make legal, fraud, payroll, tax, or official university claims.
            </p>
          </div>
          <Link
            href="/proof-passport"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-fern px-6 py-3.5 text-center text-sm font-bold text-white shadow-[0_4px_16px_rgba(47,111,78,0.25)] transition hover:bg-[#285f42] hover:-translate-y-0.5"
          >
            <span>🪪</span>
            Explore Proof Passport
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
