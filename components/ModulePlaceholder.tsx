import { PageShell } from "@/components/PageShell";

type ModulePlaceholderProps = {
  title: string;
  description: string;
};

export function ModulePlaceholder({ title, description }: ModulePlaceholderProps) {
  return (
    <PageShell className="max-w-4xl gap-8">
      <div className="rounded-lg border border-ink/10 bg-white p-8 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">MVP Module</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-normal md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-ink/70">{description}</p>
        <p className="mt-8 rounded-lg border border-citrine/30 bg-[#fffaf0] p-4 text-sm leading-6 text-ink/68">
          This demo route is ready for the next implementation slice. All verification and trust signals remain
          simulated for the MVP.
        </p>
      </div>
    </PageShell>
  );
}
