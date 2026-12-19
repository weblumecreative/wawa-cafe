import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Container from "@/components/shared/Container"
import { manifesto } from "@/config"

function Word({ children, range, progress }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  )
}

export default function Manifesto() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 45%"],
  })
  const words = manifesto.split(" ")

  return (
    <section ref={ref} className="py-28 sm:py-40">
      <Container>
        <p className="eyebrow mb-8">Our belief</p>
        <p className="font-display text-3xl leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
          {words.map((w, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            >
              {w}
            </Word>
          ))}
        </p>
      </Container>
    </section>
  )
}