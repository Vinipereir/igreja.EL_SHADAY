import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const impact = [
  "Community meals and care kits",
  "Leadership training for youth",
  "Creative worship production",
  "City outreach partnerships",
];

export default function DonationsSection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="space-y-7">
            <SectionHeading
              eyebrow="Donations"
              title="Your generosity fuels the mission"
              description="Every gift sustains worship nights, prayer gatherings, and compassionate outreach."
            />
            <div className="space-y-4 text-base text-white/70 sm:text-lg">
              {impact.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <span className="h-2 w-2 rounded-full bg-[#e0b66a]" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delayMs={120}>
          <div className="section-shell space-y-6 rounded-[28px] p-7">
            <p className="text-[11px] uppercase tracking-[0.35em] text-white/50">
              Secure giving
            </p>
            <h3 className="text-2xl font-semibold sm:text-3xl">
              Partner with us
            </h3>
            <p className="text-base text-white/70 sm:text-lg">
              Set up one-time or recurring giving in under two minutes. You will
              receive a monthly impact update from our care team.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn-primary rounded-full px-6 py-3 text-sm font-semibold"
              >
                Give now
              </Link>
              <button className="btn-ghost rounded-full px-6 py-3 text-sm">
                Download report
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
