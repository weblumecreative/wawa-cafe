import { useRef } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import Container from "@/components/shared/Container"
import Reveal from "@/components/shared/Reveal"
import SectionHeading from "@/components/shared/SectionHeading"
import { timeline } from "@/config"

export default function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <section className="py-28 sm:py-36">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Our journey"
          title={
            <>
              One cup at a <em className="text-mawa">time.</em>
            </>
          }
        />

        <ol ref={ref} className="relative mt-20 space-y-14">
          {/* track + animated fill */}
          <span className="absolute top-0 left-4 h-full w-0.5 -translate-x-1/2 bg-sand md:left-1/2" />
          <motion.span
            style={{ scaleY }}
            className="absolute top-0 left-4 h-full w-0.5 origin-top -translate-x-1/2 bg-mawa md:left-1/2"
          />

          {timeline.map((t, i) => {
            const left = i % 2 === 0
            return (
              <li
                key={t.title}
                className={`relative pl-12 md:w-1/2 ${
                  left ? "md:pr-14 md:pl-0 md:text-right" : "md:ml-auto md:pl-14"
                }`}
              >
                <span
                  className={`absolute top-2 left-4 z-10 size-4 -translate-x-1/2 rounded-full border-4 border-cream bg-mawa ring-2 ring-mawa ${
                    left
                      ? "md:left-auto md:right-0 md:translate-x-1/2"
                      : "md:left-0"
                  }`}
                />
                <Reveal y={24}>
                  <p className="eyebrow">{t.year}</p>
                  <h3 className="mt-2 text-3xl sm:text-4xl">{t.title}</h3>
                  <p className="mt-3 text-muted-foreground">{t.text}</p>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}