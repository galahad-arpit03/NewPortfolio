interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  eyebrowChar?: string;
}

export function SectionHeader({ eyebrow, title, eyebrowChar = "✦" }: SectionHeaderProps) {
  return (
    <div>
      <span className="text-sm tracking-[6px] text-[var(--text-secondary)] block mb-2">
        {eyebrowChar} {eyebrow} {eyebrowChar}
      </span>
      <h2 className="text-4xl font-bold text-[var(--text-primary)]">{title}</h2>
    </div>
  );
}
