import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function AboutSection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="space-y-7">
            <SectionHeading
              eyebrow="About"
              title="A pillar of worship in Vinhedo."
              description="Founded in 2006, Coluna El Shaday is a church family rooted in prayer, guided by scripture, and committed to creative worship and community care."
            />
            <p className="text-base text-white/70 sm:text-lg">
              Our history is shaped by nights of intercession, city outreach, and
              generations of families serving together. Every gathering is built
              to encounter God and equip people to bring hope into the world.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                "Prayer room",
                "Discipleship",
                "Mercy outreach",
                "Creative worship",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-white/60"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {["/images/about-1.svg", "/images/about-2.svg"].map((src) => (
            <Reveal key={src} delayMs={120}>
              <div className="section-shell hover-glow overflow-hidden rounded-[26px]">
                <Image
                  src={src}
                  alt="Church gathering"
                  width={520}
                  height={640}
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
