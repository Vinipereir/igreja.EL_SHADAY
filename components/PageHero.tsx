type PageHeroProps = {
  title: string;
  subtitle: string;
};

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0a0a0d]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(224,182,106,0.18),_transparent_55%)]" />
      <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-40">
        <p className="text-[11px] uppercase tracking-[0.4em] text-white/60">
          Coluna El Shaday
        </p>
        <h1 className="mt-4 font-[var(--font-display)] text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-white/70 sm:text-xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
