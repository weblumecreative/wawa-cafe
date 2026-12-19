import PageHeader from "@/components/shared/PageHeader"
import CtaBand from "@/components/shared/CtaBand"
import Manifesto from "@/sections/about/Manifesto"
import Values from "@/sections/about/Values"
import BunaCeremony from "@/sections/about/BunaCeremony"
import Timeline from "@/sections/about/Timeline"
import Seo from "@/components/shared/Seo"

export default function About() {
  return (
    <>
    <Seo title="Our Story" description="Roasted slow, served warm. The story and the buna ceremony behind Mawa Coffee & Roaster." path="/about" />

      <PageHeader
        eyebrow="Our story"
        title="Born in the home of"
        accent="coffee."
        text="Ethiopia gave the world coffee. We just try to do it justice."
      />
      <Manifesto />
      <Values />
      <BunaCeremony />
      <Timeline />
      <CtaBand />
    </>
  )
}