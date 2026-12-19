import { Link } from "react-router-dom"
import { Coffee } from "lucide-react"
import { brand } from "@/config"

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={brand.name}>
      <span className="grid size-10 place-items-center rounded-full bg-mawa text-cream transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-110">
        <Coffee className="size-5" />
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-2xl font-semibold tracking-tight ${
            light ? "text-cream" : "text-espresso"
          }`}
        >
          {brand.shortName}
        </span>
        <span
          className={`font-amharic text-[11px] ${light ? "text-cream/60" : "text-roast/60"}`}
        >
          {brand.nameAm}
        </span>
      </span>
    </Link>
  )
}