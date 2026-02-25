import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function ContactCTA() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <div className="section-shell flex flex-col items-start justify-between gap-6 rounded-[30px] p-9 md:flex-row md:items-center">
            <div>
              <p className="text-[11px] uppercase tracking-[0.35em] text-white/50">
                Visit this week
              </p>
              <h3 className="mt-4 font-[var(--font-display)] text-3xl font-semibold sm:text-4xl">
                We saved you a seat
              </h3>
              <p className="mt-4 text-base text-white/70 sm:text-lg">
                Join a Sunday gathering or a prayer night and experience the
                atmosphere of worship.
              </p>
            </div>
            <Link
              href="/contact"
              className="btn-primary rounded-full px-6 py-3 text-sm font-semibold"
            >
              Plan your visit
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
