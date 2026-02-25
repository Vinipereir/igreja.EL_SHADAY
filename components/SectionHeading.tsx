type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`space-y-4 ${align === "center" ? "text-center" : ""}`}>
      <p className="text-[11px] uppercase tracking-[0.4em] text-white/50">
        {eyebrow}
      </p>
      <h2 className="font-[var(--font-display)] text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base text-white/70 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
