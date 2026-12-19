import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import Container from "@/components/shared/Container"
import Reveal from "@/components/shared/Reveal"
import SectionHeading from "@/components/shared/SectionHeading"
import MenuCard from "@/components/shared/MenuCard"
import { getFeatured } from "@/config"

export default function FeaturedMenu() {
  const items = getFeatured()

  return (
    <section className="grain relative bg-paper py-28 sm:py-36">
      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Customer favourites"
            title={
              <>
                Taste what everyone's <em className="text-mawa">talking about.</em>
              </>
            }
          />
          <Reveal>
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-espresso px-6 py-3 font-semibold transition-colors hover:bg-espresso hover:text-cream"
            >
              Full menu
              <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

<div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 0.08} className="h-full">
              <MenuCard item={item} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}