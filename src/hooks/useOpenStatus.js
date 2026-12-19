import { useEffect, useState } from "react"
import { schedule } from "@/config"

const toMin = (s) => {
  const [h, m] = s.split(":").map(Number)
  return h * 60 + m
}

function compute() {
  // Always uses Addis Ababa time, whatever the visitor's timezone is
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: schedule.timezone,
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date())

  const h = Number(parts.find((p) => p.type === "hour").value) % 24
  const m = Number(parts.find((p) => p.type === "minute").value)
  const now = h * 60 + m
  const isOpen = now >= toMin(schedule.open) && now < toMin(schedule.close)

  return {
    isOpen,
    label: isOpen
      ? `Open now · closes ${schedule.closeLabel}`
      : `Closed · opens ${schedule.openLabel}`,
  }
}

export default function useOpenStatus() {
  const [status, setStatus] = useState(compute)
  useEffect(() => {
    const id = setInterval(() => setStatus(compute()), 60_000)
    return () => clearInterval(id)
  }, [])
  return status
}