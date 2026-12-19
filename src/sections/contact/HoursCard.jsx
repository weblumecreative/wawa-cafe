import { Clock } from "lucide-react"
import OpenStatus from "@/components/shared/OpenStatus"
import useToday from "@/hooks/useToday"
import { weeklyHours } from "@/config"

export default function HoursCard() {
  const today = useToday()

  return (
    <div className="grain relative overflow-hidden rounded-[2rem] bg-espresso p-7 text-cream sm:p-9">
      <div className="pointer-events-none absolute -top-16 -right-16 size-52 rounded-full bg-mawa/30 blur-3xl" />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <h3 className="flex items-center gap-3 text-3xl">
            <Clock className="size-6 text-mawa-light" />
            Opening hours
          </h3>
        </div>
        <OpenStatus className="mt-5" />

        <ul className="mt-6 space-y-1.5">
          {weeklyHours.map((h) => {
            const isToday = h.day === today
            return (
              <li
                key={h.day}
                className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm transition-colors ${
                  isToday ? "bg-mawa font-semibold text-cream" : "text-cream/75"
                }`}
              >
                <span className="flex items-center gap-2">
                  {h.day}
                  {isToday && (
                    <span className="rounded-full bg-cream/20 px-2 py-0.5 text-[10px] tracking-wider uppercase">
                      Today
                    </span>
                  )}
                </span>
                <span>{h.time}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}