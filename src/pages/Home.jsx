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
    <Seo
  title="Coffee, Roastery & Kitchen in Addis Ababa"
  description="Single-origin Ethiopian coffee, fresh bakes, pizza and burgers on Africa Avenue, Addis Ababa. Order ahead on WhatsApp."
  path="/"
/>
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