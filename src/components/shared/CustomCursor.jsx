import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

const INTERACTIVE = "a, button, input, textarea, [role='button']"

export default function CustomCursor() {
  const [enabled] = useState(
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches
  )
  const [hovering, setHovering] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 450, damping: 38, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 450, damping: 38, mass: 0.5 })

  useEffect(() => {
    if (!enabled) return
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e) => setHovering(!!e.target.closest?.(INTERACTIVE))
    window.addEventListener("mousemove", move)
    window.addEventListener("mouseover", over)
    return () => {
      window.removeEventListener("mousemove", move)
      window.removeEventListener("mouseover", over)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <>
      {/* trailing ring */}
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed top-0 left-0 z-[200]"
      >
        <motion.div
          animate={{ scale: hovering ? 1.8 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={`-mt-5 -ml-5 size-10 rounded-full border-2 border-mawa transition-colors ${
            hovering ? "bg-mawa/15" : "bg-transparent"
          }`}
        />
      </motion.div>
      {/* exact dot */}
      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none fixed top-0 left-0 z-[200] -mt-1 -ml-1 size-2 rounded-full bg-mawa"
      />
    </>
  )
}