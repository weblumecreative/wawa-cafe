import Container from "@/components/shared/Container"
import Reveal from "@/components/shared/Reveal"
import Icon from "@/components/shared/Icon"
import SectionHeading from "@/components/shared/SectionHeading"
import { services } from "@/config"

export default function Services() {
  return (
    <section className="py-28 sm:py-36">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Your way"
          title={
            <>
              Stay, grab, or <em className="text-mawa">we'll bring it.</em>
            </>
          }
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-[2rem] border border-sand bg-card p-8 transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:bg-espresso hover:text-cream sm:p-10">
                {/* corner glow */}
                <div className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-mawa/0 blur-2xl transition-all duration-500 group-hover:bg-mawa/40" />
                <span className="relative grid size-16 place-items-center rounded-2xl bg-mawa/10 text-mawa transition-all duration-500 group-hover:rotate-6 group-hover:bg-mawa group-hover:text-cream">
                  <Icon name={s.icon} className="size-8" />
                </span>
                <h3 className="relative mt-8 text-3xl">{s.title}</h3>
                <p className="relative mt-3 text-muted-foreground transition-colors group-hover:text-cream/70">
                  {s.text}
                </p>
                <span className="absolute right-6 bottom-4 font-display text-8xl text-espresso/5 transition-colors group-hover:text-cream/10">
                  0{i + 1}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}