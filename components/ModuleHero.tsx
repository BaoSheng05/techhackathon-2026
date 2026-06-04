type ModuleHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  noteTitle: string;
  note: string;
};

export function ModuleHero({ eyebrow, title, description, noteTitle, note }: ModuleHeroProps) {
  return (
    <header className="grid gap-6 rounded-lg border border-ink/10 bg-white p-6 shadow-soft md:p-8 lg:grid-cols-[1fr_0.78fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">{eyebrow}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-normal md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-ink/68">{description}</p>
      </div>
      <div className="rounded-lg border border-citrine/30 bg-[#fffaf0] p-5">
        <p className="text-sm font-semibold text-clay">{noteTitle}</p>
        <p className="mt-3 text-sm leading-6 text-ink/68">{note}</p>
      </div>
    </header>
  );
}
