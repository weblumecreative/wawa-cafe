import { MapPin } from "lucide-react"
import { contact } from "@/config"

export default function MapCard({ className = "" }) {
  return (
    <div
      className={`relative min-h-[18rem] overflow-hidden rounded-[2rem] border border-sand bg-paper ${className}`}
    >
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
            <span className="mx-auto grid size-16 animate-bounce place-items-center rounded-full bg-mawa text-cream shadow-xl">
              <MapPin className="size-7" />
            </span>
            <p className="mt-4 font-display text-2xl">Tap to open the map</p>
          </div>
        </a>
      )}
    </div>
  )
}