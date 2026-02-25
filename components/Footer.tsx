import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0d]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.35em] text-white/60">
            Coluna El Shaday
          </p>
          <p className="text-base text-white/70 sm:text-lg">
            Av. Avelino Capellato, 301
            <br />
            Jardim Tres Irmaos - Vinhedo - SP - 13284-480 - Brazil
          </p>
          <p className="text-base text-white/70 sm:text-lg">
            hello@colunaelshaday.org
          </p>
        </div>
        <div className="space-y-3 text-base text-white/70">
          <p className="text-white/50">Quick links</p>
          <Link className="block transition hover:text-white" href="/about">
            About
          </Link>
          <Link className="block transition hover:text-white" href="/events">
            Events
          </Link>
          <Link className="block transition hover:text-white" href="/gallery">
            Gallery
          </Link>
          <Link className="block transition hover:text-white" href="/contact">
            Contact
          </Link>
        </div>
        <div className="space-y-3 text-base text-white/70">
          <p className="text-white/50">Next steps</p>
          <Link className="block transition hover:text-white" href="/location">
            Visit us
          </Link>
          <Link className="block transition hover:text-white" href="/donations">
            Give online
          </Link>
          <button className="btn-primary mt-4 w-fit rounded-full px-5 py-2 text-xs font-semibold">
            Subscribe updates
          </button>
        </div>
      </div>
    </footer>
  );
}
