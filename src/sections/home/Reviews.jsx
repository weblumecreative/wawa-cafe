import { useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"
import Container from "@/components/shared/Container"
import SectionHeading from "@/components/shared/SectionHeading"
import { reviews, brand } from "@/config"

export default function Reviews() {
  const [api, setApi] = useState(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return
    const onSelect = () => setCurrent(api.selectedScrollSnap())
    api.on("select", onSelect)
    // autoplay
    const id = setInterval(() => api.scrollNext(), 5500)
    return () => {
      clearInterval(id)
      api.off("select", onSelect)
    }
  }, [api])

  return (
    <section className="grain relative overflow-hidden bg-forest py-28 text-cream sm:py-36">
      <div className="pointer-events-none absolute -top-20 -right-20 size-96 rounded-full bg-caramel/20 blur-3xl" />
      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="[&_h2]:text-cream [&_p]:text-cream/70 [&_.eyebrow]:text-caramel">
            <SectionHeading
              eyebrow="Kind words"
              title={
                <>
                  Loved by <em className="text-caramel">{brand.rating}★</em> and counting.
                </>
              }
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => api?.scrollPrev()}
              aria-label="Previous review"
              className="grid size-12 place-items-center rounded-full border border-cream/30 transition-colors hover:bg-cream hover:text-forest"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              onClick={() => api?.scrollNext()}
              aria-label="Next review"
              className="grid size-12 place-items-center rounded-full border border-cream/30 transition-colors hover:bg-cream hover:text-forest"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>

        <Carousel setApi={setApi} opts={{ loop: true, align: "start" }} className="mt-14">
          <CarouselContent className="-ml-5">
            {reviews.map((r, i) => (
              <CarouselItem key={i} className="pl-5 md:basis-1/2 lg:basis-1/3">
                <figure className="flex h-full flex-col rounded-[2rem] bg-cream p-8 text-espresso">
                  <Quote className="size-10 fill-mawa/15 text-mawa" />
                  <div className="mt-4 flex gap-0.5">
                    {Array.from({ length: r.rating }).map((_, s) => (
                      <Star key={s} className="size-4 fill-caramel text-caramel" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 font-display text-xl leading-snug">
                    {r.text}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-mawa font-semibold text-cream">
                      {r.name[0]}
                    </span>
                    <span className="text-sm font-semibold">{r.name}</span>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* dots */}
        <div className="mt-10 flex justify-center gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => api?.scrollTo(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === current ? "w-8 bg-caramel" : "w-2 bg-cream/30"
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}