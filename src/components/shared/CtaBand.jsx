import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import Container from "./Container"
import Reveal from "./Reveal"

// Big rounded call-to-action used at the bottom of inner pages
export default function CtaBand({
  title = <>Hungry yet? <em className="text-mawa-light">Let's fix that.</em></>,
  label = "See the menu",
  to = "/menu",
}) {
  return (
    <Container className="py-12">
      <Reveal>
        <div className="grain relative overflow-hidden rounded-[2.5rem] bg-mawa px-8 py-16 text-center text-cream sm:py-24">
          <div className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-caramel/40 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full bg-espresso/30 blur-3xl" />
          <h2 className="relative mx-auto max-w-3xl text-4xl leading-[1.05] sm:text-6xl">
            {title}
          </h2>
          <Link
            to={to}
            className="group relative mt-9 inline-flex items-center gap-2 rounded-full bg-espresso px-8 py-4 font-semibold transition-colors hover:bg-cream hover:text-espresso"
          >
            {label}
            <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </Reveal>
    </Container>
  )
}