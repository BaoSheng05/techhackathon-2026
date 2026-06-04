"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { StatusBadge } from "@/components/StatusBadge";

const navItems = [
  { href: "/", label: "Home", group: "Trust" },
  { href: "/dashboard", label: "Dashboard", group: "Decision" },
  { href: "/onboarding", label: "Career DNA", group: "Proof" },
  { href: "/proof-passport", label: "Proof Passport", group: "Proof" },
  { href: "/jd-xray", label: "JD X-Ray", group: "Decision" },
  { href: "/company-trust", label: "Company Trust", group: "Trust" },
  { href: "/value-matrix", label: "Value Matrix", group: "Decision" },
  { href: "/semantic-search", label: "Search", group: "Decision" },
  { href: "/employer", label: "Employer", group: "Trust" },
  { href: "/university", label: "University", group: "University" },
];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#f6f8f3] text-ink">
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-white/92 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-3 md:px-8 xl:flex-row xl:items-center xl:justify-between">
          <Link href="/" className="flex shrink-0 flex-col">
            <span className="text-lg font-semibold leading-6">ProofPath</span>
            <span className="text-xs font-medium text-ink/58">Trust companies. Prove skills. Unlock careers.</span>
          </Link>
          <div className="flex gap-2 overflow-x-auto pb-1 xl:flex-wrap xl:justify-end xl:overflow-visible xl:pb-0">
            {navItems.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    isActive ? "bg-fern text-white" : "bg-mist text-ink/70 hover:bg-fern/10 hover:text-fern"
                  }`}
                  title={`${item.group}: ${item.label}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>
      {children}
      <footer className="border-t border-ink/10 bg-white px-5 py-6 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm leading-6 text-ink/62">
          <div className="flex flex-wrap gap-2">
            <StatusBadge label="Verified" tone="trust" />
            <StatusBadge label="Claimed" tone="proof" />
            <StatusBadge label="Proven" tone="trust" />
            <StatusBadge label="Fading" tone="decision" />
            <StatusBadge label="High Risk" tone="risk" />
            <StatusBadge label="Repair First" tone="decision" />
            <StatusBadge label="Apply Now" tone="trust" />
            <StatusBadge label="Clarify First" tone="decision" />
          </div>
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <p>MVP uses simulated verification data. Official integrations are future roadmap features.</p>
            <p>Trust = company/job quality · Proof = skills/evidence · Decision = internship value · University = learning-to-career proof</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
