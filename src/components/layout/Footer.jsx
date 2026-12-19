import { Link } from "react-router-dom"
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react"
import Container from "@/components/shared/Container"
import Logo from "./Logo"
import { brand, contact, hours, nav, socials } from "@/config"

export default function Footer() {
  return (
    <footer className="grain relative mt-24 overflow-hidden rounded-t-[2.5rem] bg-espresso text-cream sm:rounded-t-[4rem]">
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-mawa/20 blur-3xl" />

      <Container className="relative pt-20">
        {/* Top call-to-action */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-cream/15 pb-14 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-4xl leading-[1.05] sm:text-6xl">
            Your table is <em className="text-mawa-light">waiting.</em>
          </h2>
          <a
            href={contact.mapsLink}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-mawa px-7 py-4 font-semibold text-cream transition-colors hover:bg-cream hover:text-espresso"
          >
            Get directions
            <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            <Logo light />
            <p className="max-w-xs text-sm text-cream/60">{brand.description}</p>
          </div>

          <div>
            <h4 className="eyebrow mb-5 text-caramel!">Explore</h4>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-cream/80 transition-colors hover:text-mawa-light">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eyebrow mb-5 text-caramel!">Hours</h4>
            <ul className="space-y-3 text-sm">
              {hours.map((h) => (
                <li key={h.days}>
                  <span className="block text-cream/60">{h.days}</span>
                  <span className="text-cream">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eyebrow mb-5 text-caramel!">Find us</h4>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-mawa-light" />
                {contact.address}
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-mawa-light" />
                {contact.phone}
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-mawa-light" />
                {contact.email}
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-cream/25 px-4 py-1.5 text-xs transition-colors hover:border-mawa hover:bg-mawa"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Giant wordmark */}
        <div
          aria-hidden
          className="select-none text-center font-display leading-[0.75] text-cream/[0.06]"
          style={{
            fontSize: "clamp(8rem, 30vw, 28rem)",
            fontVariationSettings: '"SOFT" 100, "WONK" 1',
            fontWeight: 800,
            marginBottom: "-0.12em",
          }}
        >
          {brand.shortName}
        </div>
      </Container>

      <div className="relative border-t border-cream/10 bg-espresso">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p>Brewed with care in Addis Ababa ☕</p>
        </Container>
      </div>
    </footer>
  )
}