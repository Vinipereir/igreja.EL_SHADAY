import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const schedule = [
  {
    day: "Terça",
    title: "Grupos em casas",
    time: "19:00 ou 19:30",
    location: "Em toda a cidade",
  },
  {
    day: "Quarta-feira",
    title: "Culto na igreja sede (Vinhedo)",
    time: "19:30 - 21:00",
    location: "Av. Avelino Capellato, 301",
  },
  {
    day: "Quinta-feira",
    title: "Culto na igreja Parque Portugal",
    time: "19:30 - 21:00",
    location: "Parque Portugal",
  },
  {
    day: "Sábado",
    title: "Culto na igreja sede",
    time: "19:30 - 21:00",
    location: "Av. Avelino Capellato, 301",
  },
  {
    day: "Domingo (manhã)",
    title: "Culto na igreja sede",
    time: "09:00 - 11:00",
    location: "Vinhedo",
    featured: true,
  },
  {
    day: "Domingo (noite)",
    title: "Culto Parque Portugal",
    time: "18:30 - 20:00",
    location: "Parque Portugal",
    featured: true,
  },
];

function ScheduleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 text-[#e0b66a]"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
    >
      <path d="M7 3v3M17 3v3M4 9h16" />
      <rect x="4" y="6" width="16" height="14" rx="2" />
    </svg>
  );
}

export default function ScheduleSection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl space-y-12 px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Horários dos Cultos"
            title="Agenda semanal de cultos"
            description="Organize sua semana com nossos cultos, grupos e momentos de oração."
          />
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-2">
          {schedule.map((item, index) => (
            <Reveal key={item.day} delayMs={index * 90}>
              <div
                className={`hover-glow rounded-[26px] border border-white/10 bg-white/5 p-6 sm:p-7 ${
                  item.featured ? "glass" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-white/15 bg-white/5 p-2">
                      <ScheduleIcon />
                    </span>
                    <p className="text-[11px] uppercase tracking-[0.35em] text-white/60">
                      {item.day}
                    </p>
                  </div>
                  {item.featured ? (
                    <span className="rounded-full border border-[#e0b66a]/40 bg-[#e0b66a]/10 px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-[#e0b66a]">
                      Featured
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-4 text-xl font-semibold sm:text-2xl">
                  {item.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-3 text-sm text-white/70">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                    {item.time}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                    {item.location}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
