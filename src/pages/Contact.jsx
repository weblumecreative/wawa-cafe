import { MapPin } from "lucide-react"
import PageHeader from "@/components/shared/PageHeader"
import Container from "@/components/shared/Container"
import Reveal from "@/components/shared/Reveal"
import MapCard from "@/components/shared/MapCard"
import ContactCards from "@/sections/contact/ContactCards"
import ContactForm from "@/sections/contact/ContactForm"
import HoursCard from "@/sections/contact/HoursCard"
import Faq from "@/sections/contact/Faq"
import { contact } from "@/config"
import Seo from "@/components/shared/Seo"

export default function Contact() {
  return (
    <>
<Seo title="Visit & Contact" description="Find us at Fayma Mall, Bethel, Addis Ababa. Hours, map, WhatsApp and reservations." path="/contact" />      <PageHeader
        eyebrow="Visit us"
        title="Come say"
        accent="selam."
text="Find us on the 2nd floor of Fayma Mall, Bethel. The kettle is always on."      />

      <ContactCards />

      <Container className="grid gap-6 py-20 lg:grid-cols-2">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal delay={0.12} className="space-y-6">
          <HoursCard />
          <div className="flex items-start gap-3 px-2">
            <MapPin className="mt-1 size-5 shrink-0 text-mawa" />
            <div>
              <p className="font-semibold">{contact.address}</p>
              <p className="text-sm text-muted-foreground">{contact.city}</p>
            </div>
          </div>
          <MapCard className="h-72" />
        </Reveal>
      </Container>

      <Faq />
    </>
  )
}