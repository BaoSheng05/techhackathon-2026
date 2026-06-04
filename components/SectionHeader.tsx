type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fern">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-normal text-ink md:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-ink/70">{description}</p>
    </div>
  );
}
