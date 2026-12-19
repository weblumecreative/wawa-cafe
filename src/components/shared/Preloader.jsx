import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { brand } from "@/config"

const KEY = "mawa-intro"

export default function Preloader() {
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem(KEY)
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!show) return
    const id = setTimeout(() => {
      setShow(false)
      try {
        sessionStorage.setItem(KEY, "1")
      } catch {
        /* ignore */
      }
    }, 1900)
    return () => clearTimeout(id)
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="grain fixed inset-0 z-[300] grid place-items-center rounded-b-[3rem] bg-cream"
        >
          <div className="text-center">
            <svg viewBox="0 0 120 120" className="mx-auto size-32" fill="none">
              {/* steam */}
              {[44, 60, 76].map((x, i) => (
                <path
                  key={x}
                  d={`M${x} 40 q-6 -8 0 -16 q6 -8 0 -16`}
                  stroke="#E8571A"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="animate-steam"
                  style={{ animationDelay: `${i * 0.4}s` }}
                />
              ))}
              {/* cup */}
              <path d="M24 52h64v24a28 28 0 0 1-28 28h-8a28 28 0 0 1-28-28V52z" fill="#2A1810" />
              <path d="M88 60h6a10 10 0 0 1 0 20h-8" stroke="#2A1810" strokeWidth="6" strokeLinecap="round" />
              <rect x="24" y="52" width="64" height="8" rx="4" fill="#E8571A" />
            </svg>

            <p className="mt-4 font-display text-5xl text-espresso">{brand.shortName}</p>
            <p className="font-amharic text-sm text-roast/60">{brand.nameAm}</p>

            <div className="mx-auto mt-6 h-1 w-40 overflow-hidden rounded-full bg-sand">
              <motion.div
                className="h-full bg-mawa"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}