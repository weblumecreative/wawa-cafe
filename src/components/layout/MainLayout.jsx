import { Suspense } from "react"
import { useLocation, useOutlet } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import CartBar from "@/components/shared/CartBar"
import ScrollProgress from "@/components/shared/ScrollProgress"
import Preloader from "@/components/shared/Preloader"
import CustomCursor from "@/components/shared/CustomCursor"
import ScrollTopButton from "@/components/shared/ScrollTopButton"

export default function MainLayout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()

  return (
    <div className="flex min-h-screen flex-col">
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          className="flex-1"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<div className="min-h-screen" />}>{outlet}</Suspense>
        </motion.main>
      </AnimatePresence>

      <Footer />
      <CartBar />
      <ScrollTopButton />
    </div>
  )
}