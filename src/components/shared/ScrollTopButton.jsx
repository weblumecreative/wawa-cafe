import { AnimatePresence, motion } from "framer-motion"
import { ArrowUp } from "lucide-react"
import useScrolled from "@/hooks/useScrolled"

export default function ScrollTopButton() {
  const show = useScrolled(700)
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed right-4 bottom-24 z-40 grid size-12 place-items-center rounded-full bg-cream text-espresso shadow-lg ring-1 ring-sand transition-colors hover:bg-mawa hover:text-cream sm:right-5 sm:bottom-5"
        >
          <ArrowUp className="size-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}