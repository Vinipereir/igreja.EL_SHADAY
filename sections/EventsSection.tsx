import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const events = [
  {
    title: "Night of Glory Worship",
    date: "Every Friday, 20:00",
    description: "A cinematic worship night with prayer, soundscapes, and live band.",
  },
  {
    title: "Prayer and Healing Gathering",
    date: "Wednesdays, 19:30",
    description: "Focused intercession, testimonies, and ministry time for healing.",
  },
  {
    title: "Family Sunday Experience",
    date: "Sundays, 09:00 and 18:30",
    description: "Multi-generational worship, teaching, and kids ministry.",
  },
];

export default function EventsSection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl space-y-12 px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Events"
            title="Gather with us this week"
            description="Moments of worship, prayer, and community designed for every season."
          />
        </Reveal>
        <div className="grid gap-7 md:grid-cols-3">
          {events.map((event, index) => (
            <Reveal key={event.title} delayMs={index * 120}>
              <div className="hover-glow glass rounded-[26px] p-7">
                <p className="text-[11px] uppercase tracking-[0.35em] text-white/50">
                  {event.date}
                </p>
                <h3 className="mt-4 text-xl font-semibold">{event.title}</h3>
                <p className="mt-4 text-base text-white/70">
                  {event.description}
                </p>
                <button className="mt-6 text-sm font-semibold text-[#e0b66a]">
                  Reserve seat
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
