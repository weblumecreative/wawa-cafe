import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import Container from "@/components/shared/Container"
import Icon from "@/components/shared/Icon"
import SectionHeading from "@/components/shared/SectionHeading"
import { bunaSteps } from "@/config"

export default function BunaCeremony() {
  const [active, setActive] = useState(0)
  const step = bunaSteps[active]

  // auto-advance; restarts whenever the step changes (including manual clicks)
  useEffect(() => {
    const id = setTimeout(() => setActive((a) => (a + 1) % bunaSteps.length), 6000)
    return () => clearTimeout(id)
  }, [active])

  return (
    <section className="grain relative overflow-hidden bg-espresso py-28 text-cream sm:py-36">
      <div className="pointer-events-none absolute top-0 -left-32 size-[30rem] rounded-full bg-mawa/20 blur-3xl" />
      <Container className="relative">
        <div className="[&_h2]:text-cream [&_p]:text-cream/70 [&_.eyebrow]:text-caramel">
          <SectionHeading
            eyebrow="A living tradition"
            title={
              <>
                The buna ceremony in <em className="text-mawa-light">five steps.</em>
              </>
            }
            text="In Ethiopia, coffee is a ritual. Here is how it unfolds."
          />
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* step list */}
          <ol className="space-y-2">
            {bunaSteps.map((s, i) => {
              const on = i === active
              return (
                <li key={s.title}>
                  <button
                    onClick={() => setActive(i)}
                    className={`relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border px-5 py-4 text-left transition-colors ${
                      on
                        ? "border-mawa bg-mawa/15"
                        : "border-cream/10 hover:border-cream/30"
                    }`}
                  >
                    <span
                      className={`font-display text-2xl italic ${
                        on ? "text-mawa-light" : "text-cream/30"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span className="text-lg font-semibold">{s.title}</span>
                    {on && (
                      <motion.span
                        key={active}
                        className="absolute bottom-0 left-0 h-0.5 bg-mawa"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 6, ease: "linear" }}
                      />
                    )}
                  </button>
                </li>
              )
            })}
          </ol>

          {/* detail card */}
          <div className="relative min-h-[22rem] overflow-hidden rounded-[2rem] bg-cream p-8 text-espresso sm:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="flex h-full flex-col"
              >
                <span className="grid size-20 place-items-center rounded-3xl bg-mawa text-cream">
                  <Icon name={step.icon} className="size-10" />
                </span>
                <h3 className="mt-8 text-4xl sm:text-5xl">{step.title}</h3>
                <p className="mt-4 max-w-md text-lg text-roast/80">{step.text}</p>
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-4 -bottom-10 font-display text-[12rem] leading-none text-espresso/[0.05] italic"
                >
                  {active + 1}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  )
}