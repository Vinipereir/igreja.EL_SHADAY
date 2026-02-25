import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function LocationSection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl space-y-12 px-6">
        <Reveal>
          <div className="space-y-7">
            <SectionHeading
              eyebrow="Location"
              title="Nossa igreja em dois enderecos"
              description="Encontre a igreja sede em Vinhedo e o campus Parque Portugal durante a semana."
            />
          </div>
        </Reveal>
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-6">
              <div className="space-y-3 text-base text-white/70 sm:text-lg">
                <p className="text-[11px] uppercase tracking-[0.35em] text-white/50">
                  Igreja sede - Vinhedo
                </p>
                <p>Av. Avelino Capellato, 301 - Jardim Tres Irmaos - Vinhedo - SP - 13284-480 - Brazil</p>
                <p>Domingos: 09:00 - 11:00 e 18:30 - 20:00</p>
                <p>Sala de oracao: todos os dias 06:00 - 22:00</p>
              </div>
              <div className="overflow-hidden rounded-[28px] border border-white/10">
                <iframe
                  title="Igreja sede Coluna El Shaday"
                  src="https://www.google.com/maps?q=Av.%20Avelino%20Capellato%2C%20301%20-%20Jardim%20Tres%20Irmaos%20-%20Vinhedo%20-%20SP%20-%2013284-480%20-%20Brazil&output=embed"
                  className="h-[340px] w-full"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delayMs={120}>
            <div className="space-y-6">
              <div className="space-y-3 text-base text-white/70 sm:text-lg">
                <p className="text-[11px] uppercase tracking-[0.35em] text-white/50">
                  Igreja Parque Portugal
                </p>
                <p>R. do Fado, 474-520 - Chacaras Alpina</p>
                <p>Quintas: 19:30 - 21:00</p>
                <p>Domingos: 18:30 - 20:00</p>
              </div>
              <div className="overflow-hidden rounded-[28px] border border-white/10">
                <iframe
                  title="Igreja Parque Portugal"
                  src="https://www.google.com/maps?q=R.%20do%20Fado%2C%20474-520%20-%20Chacaras%20Alpina&output=embed"
                  className="h-[340px] w-full"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
