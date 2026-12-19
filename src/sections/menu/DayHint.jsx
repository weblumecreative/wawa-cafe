import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Icon from "@/components/shared/Icon"
import useDayPart from "@/hooks/useDayPart"
import { categories } from "@/config"

// "Good morning. Start with Breakfast →"
export default function DayHint({ onPick }) {
  const part = useDayPart()
  const cat = categories.find((c) => c.id === part.suggest)
  if (!cat) return null

  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      onClick={() => onPick(cat.id)}
      className="group inline-flex items-center gap-3 rounded-full border border-caramel/50 bg-caramel/15 py-2 pr-5 pl-2 text-sm transition-colors hover:bg-caramel/30"
    >
      <span className="grid size-9 place-items-center rounded-full bg-caramel text-espresso">
        <Icon name={part.icon} className="size-4.5" />
      </span>
      <span>
        <strong className="font-semibold">{part.label}.</strong> {part.text}{" "}
        <span className="font-semibold text-mawa">{cat.label}</span>
      </span>
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </motion.button>
  )
}