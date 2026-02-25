import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <span className="particle float-1" />
        <span className="particle float-2" />
        <span className="particle float-3" />
        <span className="particle float-4" />
        <span className="particle float-5" />
      </div>
      <div className="glow-orb animate-sway -left-24 top-24 h-64 w-64" />
      <div className="glow-orb cool animate-drift right-12 top-40 h-56 w-56" />
      <div className="glow-orb ember animate-sway bottom-16 right-1/3 h-72 w-72" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 pb-28 pt-36">
        <Reveal>
          <p className="shimmer-line mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-[11px] uppercase tracking-[0.4em] text-white/70">
            Cinematic worship church
          </p>
        </Reveal>
        <h1 className="title-rise-soft golden-halo glow-text font-[var(--font-display)] text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
          Coluna El Shaday
        </h1>
        <Reveal delayMs={120}>
          <p className="mt-6 max-w-2xl text-lg text-white/70 sm:text-xl">
            A house of prayer, worship, and compassionate mission. Join us as we
            gather with one voice to lift Jesus and serve our city.
          </p>
        </Reveal>
        <Reveal delayMs={240}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/events"
              className="btn-primary worship-glow rounded-full px-6 py-3 text-sm font-semibold"
            >
              See upcoming events
            </Link>
            <Link
              href="/contact"
              className="btn-ghost rounded-full px-6 py-3 text-sm"
            >
              Plan a visit
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
