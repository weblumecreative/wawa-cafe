import Hero from "@/sections/home/Hero"
import Marquee from "@/sections/home/Marquee"
import Story from "@/sections/home/Story"
import FeaturedMenu from "@/sections/home/FeaturedMenu"
import Services from "@/sections/home/Services"
import Reviews from "@/sections/home/Reviews"
import Location from "@/sections/home/Location"
import { sections } from "@/config"
import Seo from "@/components/shared/Seo"

export default function Home() {
  return (
    <>
    <Seo title="Coffee & Cakes in Bethel, Addis Ababa" description="Freshly made coffee and cakes on the 2nd floor of Fayma Mall, Bethel. Order ahead on WhatsApp." path="/" />

      {sections.hero && <Hero />}
      {sections.marquee && <Marquee />}
      {sections.story && <Story />}
      {sections.featuredMenu && <FeaturedMenu />}
      {sections.services && <Services />}
      {sections.reviews && <Reviews />}
      {sections.location && <Location />}
    </>
  )
}