import { Asterisk } from "lucide-react"
import { marqueeItems } from "@/config"

export default function Marquee() {
  // Duplicated so the loop is seamless (animation moves -50%)
  const row = [...marqueeItems, ...marqueeItems]

  return (
    <section className="-rotate-1 overflow-hidden bg-mawa py-5 text-cream shadow-lg" aria-hidden>
      <div className="flex w-max animate-marquee">
        {[0, 1].map((n) => (
          <div key={n} className="flex shrink-0 items-center">
            {row.map((text, i) => (
              <span key={i} className="flex items-center">
                <span className="px-6 font-display text-3xl italic sm:text-4xl">{text}</span>
                <Asterisk className="size-7 text-espresso/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}