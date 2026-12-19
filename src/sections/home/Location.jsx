import { MapPin, Clock, Phone, ArrowUpRight } from "lucide-react"
import Container from "@/components/shared/Container"
import Reveal from "@/components/shared/Reveal"
import SectionHeading from "@/components/shared/SectionHeading"
import OpenStatus from "@/components/shared/OpenStatus"
import { contact, hours } from "@/config"

export default function Location() {
  return (
    <section className="py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Visit us"
          title={
            <>
              Find us on <em className="text-mawa">Africa Avenue.</em>
            </>
          }
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* info card */}
          <Reveal>
            <div className="flex h-full flex-col justify-between gap-8 rounded-[2rem] bg-espresso p-8 text-cream sm:p-10">
              <div className="space-y-7">
                <OpenStatus />

                <div className="flex gap-4">
                  <MapPin className="mt-1 size-5 shrink-0 text-mawa-light" />
                  <div>
                    <p className="font-semibold">{contact.address}</p>
                    <p className="text-sm text-cream/60">{contact.city}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock className="mt-1 size-5 shrink-0 text-mawa-light" />
                  <ul className="space-y-2 text-sm">
                    {hours.map((h) => (
                      <li key={h.days} className="flex justify-between gap-6">
                        <span className="text-cream/60">{h.days}</span>
                        <span>{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-4">
                  <Phone className="mt-1 size-5 shrink-0 text-mawa-light" />
                  <p>{contact.phone}</p>
                </div>
              </div>

              <a
                href={contact.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-mawa px-7 py-4 font-semibold transition-colors hover:bg-cream hover:text-espresso"
              >
                Open in Google Maps
                <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>

          {/* map */}
          <Reveal delay={0.15}>
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[2rem] border border-sand bg-paper">
              {contact.mapsEmbed ? (
                <iframe
                  title="Mawa Coffee location"
                  src={contact.mapsEmbed}
                  className="absolute inset-0 size-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <a
                  href={contact.mapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="grain absolute inset-0 grid place-items-center bg-linear-to-br from-sage/40 to-paper text-center"
                >
                  <div>
                    <span className="mx-auto grid size-20 animate-bounce place-items-center rounded-full bg-mawa text-cream shadow-xl">
                      <MapPin className="size-9" />
                    </span>
                    <p className="mt-5 font-display text-3xl">Tap to open the map</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Add your embed link in config.js → contact.mapsEmbed
                    </p>
                  </div>
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}