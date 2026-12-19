import { useEffect } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

// index === null means closed
export default function Lightbox({ items, index, onClose, onIndex }) {
  const open = index !== null
  const total = items.length

  useEffect(() => {
    if (!open) return
    const prev = () => onIndex((index - 1 + total) % total)
    const next = () => onIndex((index + 1) % total)
    const onKey = (e) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") prev()
      if (e.key === "ArrowRight") next()
    }
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, index, total, onClose, onIndex])

  const item = open ? items[index] : null
  const go = (d) => onIndex((index + d + total) % total)

  // Portal to <body>: the page wrapper is animated (transformed),
  // which would break position: fixed.
  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          key="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex flex-col bg-espresso/95 backdrop-blur-md"
          onClick={onClose}
        >
          <div className="flex items-center justify-between p-4 text-cream sm:p-6">
            <span className="font-display text-xl italic">
              {index + 1} <span className="text-cream/40">/ {total}</span>
            </span>
            <button
              onClick={onClose}
              aria-label="Close"
              className="grid size-11 place-items-center rounded-full bg-cream/10 hover:bg-mawa"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <button
              onClick={(e) => { e.stopPropagation(); go(-1) }}
              aria-label="Previous"
              className="absolute left-3 z-10 hidden size-12 place-items-center rounded-full bg-cream/10 text-cream hover:bg-mawa sm:grid"
            >
              <ChevronLeft className="size-6" />
            </button>

            <motion.img
              key={item.full}
              src={item.full}
              alt={item.caption}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              drag="x"
              dragSnapToOrigin
              dragElastic={0.4}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(1)
                else if (info.offset.x > 80) go(-1)
              }}
              className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
            />

            <button
              onClick={(e) => { e.stopPropagation(); go(1) }}
              aria-label="Next"
              className="absolute right-3 z-10 hidden size-12 place-items-center rounded-full bg-cream/10 text-cream hover:bg-mawa sm:grid"
            >
              <ChevronRight className="size-6" />
            </button>
          </div>

          <p className="p-6 text-center font-display text-2xl text-cream">
            {item.caption}
          </p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}