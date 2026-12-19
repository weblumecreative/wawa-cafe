import * as Icons from "lucide-react"

// Lets config.js refer to icons by name, e.g. icon: "Coffee"
export default function Icon({ name, ...props }) {
  const Cmp = Icons[name] || Icons.Coffee
  return <Cmp {...props} />
}