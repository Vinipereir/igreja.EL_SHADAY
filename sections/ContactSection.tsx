import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function ContactSection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="space-y-7">
            <SectionHeading
              eyebrow="Contact"
              title="We would love to meet you."
              description="Reach out for prayer, pastoral care, or to plan your visit."
            />
            <div className="space-y-4 text-base text-white/70 sm:text-lg">
              <p>hello@colunaelshaday.org</p>
              <p>+55 (19) 4020-8844</p>
              <p>Av. Avelino Capellato, 301 - Jardim Tres Irmaos - Vinhedo - SP - 13284-480 - Brazil</p>
            </div>
          </div>
        </Reveal>
        <Reveal delayMs={120}>
          <form className="section-shell space-y-5 rounded-[28px] p-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-[11px] uppercase tracking-[0.35em] text-white/50">
                  First name
                </label>
                <input
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40"
                  placeholder="Your first name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] uppercase tracking-[0.35em] text-white/50">
                  Last name
                </label>
                <input
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40"
                  placeholder="Your last name"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] uppercase tracking-[0.35em] text-white/50">
                Email
              </label>
              <input
                type="email"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40"
                placeholder="you@email.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] uppercase tracking-[0.35em] text-white/50">
                Message
              </label>
              <textarea
                rows={4}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40"
                placeholder="Tell us how we can help"
              />
            </div>
            <button
              type="submit"
              className="btn-primary w-full rounded-full px-6 py-3 text-sm font-semibold"
            >
              Send message
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
