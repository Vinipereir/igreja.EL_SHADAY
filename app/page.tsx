"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

export default function LandingPage() {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleEnter = () => {
    setIsTransitioning(true);
    window.setTimeout(() => {
      router.push("/home");
    }, 700);
  };

  const handleToggleAudio = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const video = videoRef.current;
    if (video) {
      video.muted = nextMuted;
      if (!nextMuted) {
        video.volume = 0.8;
        void video.play();
      }
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0b] text-white">
      <div className={`page-transition ${isTransitioning ? "is-active" : ""}`} />
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay
          muted={isMuted}
          loop
          playsInline
          poster="/images/hero-poster.svg"
        >
          <source
            src="/videos/pikaso-untitled-project-2026-02-25.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 video-overlay-hero" />
      </div>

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
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleEnter}
              className="rounded-full bg-gradient-to-r from-[#e0b66a]/90 to-[#c7904c]/90 px-5 py-2 text-[11px] uppercase tracking-[0.28em] text-[#0b0b10] transition hover:from-[#e0b66a] hover:to-[#c7904c]"
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={handleToggleAudio}
              className="rounded-full border border-white/10 bg-gradient-to-r from-white/10 to-white/5 px-5 py-2 text-[11px] uppercase tracking-[0.28em] text-white/80 transition hover:border-white/30 hover:text-white"
              aria-pressed={!isMuted}
            >
              {isMuted ? "Ativar som" : "Sem som"}
            </button>
          </div>
        </div>
        <div className="flex w-full justify-start lg:w-auto lg:justify-end" />
      </main>
    </div>
  );
}
