import { Coffee } from "lucide-react"

export default function RotatingBadge({
  text = "ROASTED SLOW • SERVED WARM • BUNA • ",
  className = "size-32",
}) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 200" className="size-full animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text
          className="fill-espresso font-sans"
          style={{ fontSize: 15, fontWeight: 700 }}
        >
          <textPath href="#badge-circle" textLength="495" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto grid size-12 place-items-center rounded-full bg-mawa text-cream">
        <Coffee className="size-5" />
      </span>
    </div>
  )
}