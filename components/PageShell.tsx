type PageShellProps = {
  children: React.ReactNode;
  className?: string;
};

export function PageShell({ children, className = "" }: PageShellProps) {
  return (
    <main className="min-h-screen bg-[#f6f8f3] px-5 py-6 text-ink md:px-8">
      <section className={`mx-auto flex max-w-7xl flex-col gap-6 ${className}`}>{children}</section>
    </main>
  );
}
