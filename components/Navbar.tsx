"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/home" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Location", href: "/location" },
  { label: "Donations", href: "/donations" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? "navbar-glass" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/home" className="flex items-center gap-3">
          <span className="pulse-ring flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-semibold">
            CE
          </span>
          <div className="leading-tight">
            <p className="text-xs uppercase tracking-[0.28em] text-white/60">
              Coluna El Shaday
            </p>
            <p className="text-base font-semibold">Worship Church</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-white/70 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className="btn-ghost rounded-full px-4 py-2 text-sm">
            Plan a visit
          </Link>
          <Link
            href="/donations"
            className="btn-primary rounded-full px-4 py-2 text-sm font-semibold"
          >
            Give
          </Link>
        </div>

        <button className="lg:hidden rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70">
          Menu
        </button>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px shimmer-line" />
    </header>
  );
}
