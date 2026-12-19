import { useState } from "react"
import { schedule } from "@/config"

// Returns today's weekday name in Addis Ababa time, e.g. "Saturday"
export default function useToday() {
  const [day] = useState(() =>
    new Intl.DateTimeFormat("en-US", {
      timeZone: schedule.timezone,
      weekday: "long",
    }).format(new Date())
  )
  return day
}