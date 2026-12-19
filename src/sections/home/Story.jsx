import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import Container from "@/components/shared/Container"
import Reveal from "@/components/shared/Reveal"
import SmartImage from "@/components/shared/SmartImage"
import Counter from "@/components/shared/Counter"
import { story, hero } from "@/config"

export default function Story() {
  return (
    <section className="py-28 sm:py-36">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        {/* overlapping images */}
        <Reveal className="relative mx-auto w-full max-w-lg">
          <SmartImage
            src={story.image}
            alt="Inside Mawa"
            className="aspect-4/5 rounded-[2rem] shadow-2xl"
          />
          <SmartImage
            src={hero.floatingImage}
            alt=""
            className="absolute -right-6 -bottom-10 aspect-square w-2/5 rounded-[1.5rem] border-[6px] border-cream shadow-xl sm:-right-12"
          />
          <div className="absolute -top-5 -left-5 -z-10 size-full rounded-[2rem] bg-forest/15" />
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">{story.eyebrow}</p>
            <h2 className="mt-3 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              {story.title}
            </h2>
          </Reveal>

          <div className="mt-8 space-y-5 text-lg text-roast/80">
            {story.body.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          {/* animated stats */}
          <div className="mt-12 grid grid-cols-3 gap-4 border-y border-sand py-8">
            {story.stats.map((s) => (
              <Reveal key={s.label}>
                <p className="font-display text-4xl text-mawa sm:text-5xl">
                  <Counter to={s.value} decimals={s.decimals} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-2 font-semibold text-espresso hover:text-mawa"
            >
              Read our full story
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}