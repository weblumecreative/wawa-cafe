import Container from "@/components/shared/Container"
import Reveal from "@/components/shared/Reveal"
import Icon from "@/components/shared/Icon"
import SmartImage from "@/components/shared/SmartImage"
import { values, story } from "@/config"

export default function Values() {
  return (
    <section className="pb-28 sm:pb-36">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <SmartImage
            src={story.image}
            alt="Inside Mawa"
            className="aspect-4/5 rounded-t-full rounded-b-[2rem] shadow-2xl"
          />
        </Reveal>

        <div className="space-y-5">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <div className="group flex gap-5 rounded-[1.75rem] border border-sand bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-mawa/40 hover:shadow-lg sm:p-8">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-mawa/10 text-mawa transition-all duration-500 group-hover:rotate-6 group-hover:bg-mawa group-hover:text-cream">
                  <Icon name={v.icon} className="size-7" />
                </span>
                <div>
                  <h3 className="text-2xl">{v.title}</h3>
                  <p className="mt-1.5 text-muted-foreground">{v.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}