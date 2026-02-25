"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LandingPage() {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleEnter = () => {
    setIsTransitioning(true);
    window.setTimeout(() => {
      router.push("/");
    }, 700);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0b] text-white">
      <div className={`page-transition ${isTransitioning ? "is-active" : ""}`} />
      <div className="pointer-events-none absolute inset-0">
        <span className="particle float-1" />
        <span className="particle float-2" />
        <span className="particle float-3" />
      </div>

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-10 px-6 py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-white/60">
            Cinematic worship church
          </p>
          <h1 className="title-rise-soft golden-halo glow-text font-[var(--font-display)] text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
            Coluna El Shaday
          </h1>
        </div>
        <div className="flex w-full justify-start lg:w-auto lg:justify-end">
          <button
            type="button"
            onClick={handleEnter}
            className="btn-primary worship-glow rounded-full px-8 py-3 text-sm font-semibold"
          >
            Entrar
          </button>
        </div>
      </main>
    </div>
  );
}
