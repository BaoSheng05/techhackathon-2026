"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { DemoRescueButton } from "@/components/DemoRescueButton";
import { StatusBadge } from "@/components/StatusBadge";

const navItems = [
  { href: "/", label: "Home", group: "Trust", icon: "🏠" },
  { href: "/dashboard", label: "Dashboard", group: "Decision", icon: "📊" },
  { href: "/onboarding", label: "Career DNA", group: "Proof", icon: "🧬" },
  { href: "/proof-passport", label: "Proof Passport", group: "Proof", icon: "🪪" },
  { href: "/jd-xray", label: "JD X-Ray", group: "Decision", icon: "🔍" },
  { href: "/company-trust", label: "Company Trust", group: "Trust", icon: "🏢" },
  { href: "/value-matrix", label: "Value Matrix", group: "Decision", icon: "📈" },
  { href: "/semantic-search", label: "Search", group: "Decision", icon: "🔎" },
  { href: "/employer", label: "Employer", group: "Trust", icon: "💼" },
  { href: "/university", label: "University", group: "University", icon: "🎓" },
];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#f6f8f3] text-ink">
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-200 ${
          scrolled
            ? "border-ink/12 bg-white/95 shadow-[0_2px_20px_rgba(23,33,28,0.08)] backdrop-blur-md"
            : "border-ink/8 bg-white/90 backdrop-blur-md"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 flex-col group">
            <span className="text-lg font-bold leading-6 transition-colors group-hover:text-fern">ProofPath</span>
            <span className="text-[11px] font-medium text-ink/50 transition-colors group-hover:text-ink/70">
              Trust · Prove · Unlock
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden gap-1 overflow-x-auto xl:flex xl:flex-wrap xl:justify-end">
            {navItems.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? "bg-fern text-white shadow-[0_2px_8px_rgba(47,111,78,0.25)]"
                      : "text-ink/65 hover:bg-fern/10 hover:text-fern"
                  }`}
                  title={`${item.group}: ${item.label}`}
                >
                  <span className="mr-1.5">{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink/10 bg-mist text-ink transition hover:bg-fern/10 hover:text-fern xl:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="2" y1="2" x2="16" y2="16" />
                <line x1="16" y1="2" x2="2" y2="16" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="2" y1="4" x2="16" y2="4" />
                <line x1="2" y1="9" x2="16" y2="9" />
                <line x1="2" y1="14" x2="16" y2="14" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="animate-fade-in border-t border-ink/8 bg-white/98 px-5 pb-4 pt-3 backdrop-blur-md xl:hidden">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {navItems.map((item) => {
                const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-fern text-white"
                        : "bg-mist text-ink/70 hover:bg-fern/10 hover:text-fern"
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-mist px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-fern" />
              <span className="text-xs font-semibold text-ink/60">MVP &middot; Simulated verification only</span>
            </div>
          </div>
        )}
      </header>

      <div className="animate-fade-in">{children}</div>
      <DemoRescueButton />

      <footer className="border-t border-ink/8 bg-white px-5 py-8 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-base font-bold text-ink">ProofPath</p>
              <p className="mt-1 text-sm font-medium text-ink/55">Asia&apos;s Trust-and-Proof Career OS</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <StatusBadge label="Verified" tone="trust" />
              <StatusBadge label="Claimed" tone="proof" />
              <StatusBadge label="Proven" tone="trust" />
              <StatusBadge label="High Risk" tone="risk" />
              <StatusBadge label="Clarify First" tone="decision" />
            </div>
          </div>

          <div className="border-t border-ink/8 pt-5">
            <div className="flex flex-col gap-2 text-sm leading-6 text-ink/55 md:flex-row md:items-center md:justify-between">
              <p>MVP uses simulated verification data. Official integrations are future roadmap features.</p>
              <p className="text-xs">
                Trust · Proof · Decision · University
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
