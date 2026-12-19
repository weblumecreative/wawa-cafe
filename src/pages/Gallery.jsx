import PageHeader from "@/components/shared/PageHeader"
import CtaBand from "@/components/shared/CtaBand"
import GalleryGrid from "@/sections/gallery/GalleryGrid"
import Seo from "@/components/shared/Seo"

export default function Gallery() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="A look"
        accent="inside."
        text="Warm light, green plants, and plates worth photographing."
      />
      <Seo title="Gallery" description="A look inside Mawa: the space, the coffee and the food." path="/gallery" />

      <GalleryGrid />
      <CtaBand
        title={<>Seen enough? <em className="text-mawa-light">Come taste it.</em></>}
        label="Plan your visit"
        to="/contact"
      />
    </>
  )
}