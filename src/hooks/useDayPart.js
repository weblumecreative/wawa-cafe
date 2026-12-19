import { useState } from "react"
import { schedule, dayParts, dayPartFallback } from "@/config"

function addisHour() {
  const h = new Intl.DateTimeFormat("en-US", {
    timeZone: schedule.timezone,
    hour: "numeric",
    hour12: false,
  }).format(new Date())
  return Number(h) % 24
}

export default function useDayPart() {
  const [hour] = useState(addisHour)
  return dayParts.find((p) => hour >= p.from && hour < p.to) || dayPartFallback
}