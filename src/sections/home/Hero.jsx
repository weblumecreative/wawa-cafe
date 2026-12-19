import { Link } from "react-router-dom"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Star } from "lucide-react"
import Container from "@/components/shared/Container"
import SmartImage from "@/components/shared/SmartImage"
import OpenStatus from "@/components/shared/OpenStatus"
import RotatingBadge from "@/components/shared/RotatingBadge"
import { hero, brand } from "@/config"

export default function Hero() {
  const { scrollY } = useScroll()
  const imgY = useTransform(scrollY, [0, 700], [0, 90])
  const cupY = useTransform(scrollY, [0, 700], [0, -60])

  const words = hero.title.split(" ")

  return (
    <section className="grain relative overflow-hidden bg-paper pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* soft color blobs */}
      <div className="pointer-events-none absolute -top-32 right-0 size-[34rem] rounded-full bg-mawa/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 size-96 rounded-full bg-forest/15 blur-3xl" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        {/* ── Left: text ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap items-center gap-3"
          >
            <OpenStatus />
            <span className="eyebrow">{hero.eyebrow}</span>
          </motion.div>

          {/* word-by-word headline reveal */}
          <h1 className="display-xl mt-7">
            {words.map((w, i) => (
              <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className={`inline-block ${i === words.length - 1 ? "text-mawa italic" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.25 + i * 0.09, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-8 max-w-lg text-lg text-roast/80"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to={hero.primaryCta.to}
              className="group inline-flex items-center gap-2 rounded-full bg-mawa px-7 py-4 font-semibold text-cream transition-colors hover:bg-espresso"
            >
              {hero.primaryCta.label}
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to={hero.secondaryCta.to}
              className="rounded-full border-2 border-espresso/15 px-7 py-3.5 font-semibold transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
            >
              {hero.secondaryCta.label}
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="mt-10 font-amharic text-xl text-roast/60"
          >
            {brand.nameAm}
          </motion.p>
        </div>

        {/* ── Right: arch image composition ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <motion.div style={{ y: imgY }} className="relative">
            <SmartImage
              src={hero.image}
              alt="Coffee served at Mawa"
              className="aspect-4/5 rounded-t-full rounded-b-[2rem] shadow-[0_40px_80px_-30px_rgba(42,24,16,0.5)]"
            />
            {/* orange arch outline */}
            <div className="pointer-events-none absolute -inset-3 -z-10 rounded-t-full rounded-b-[2.5rem] border-2 border-mawa/40" />
          </motion.div>

          {/* floating cup */}
          <motion.div
            style={{ y: cupY }}
            className="absolute -bottom-6 -left-6 z-10 sm:-left-12"
          >
            <div className="animate-float size-32 overflow-hidden rounded-full border-[6px] border-cream shadow-xl sm:size-40">
              <SmartImage src={hero.floatingImage} alt="" className="size-full" />
            </div>
          </motion.div>

          {/* rotating badge */}
          <div className="absolute -top-6 -right-2 z-10 rounded-full bg-cream p-2 shadow-lg sm:-right-8">
            <RotatingBadge className="size-28 sm:size-32" />
          </div>

          {/* rating chip */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4 }}
            className="absolute right-2 bottom-10 z-10 flex items-center gap-3 rounded-2xl bg-cream px-4 py-3 shadow-xl sm:-right-6"
          >
            <span className="grid size-10 place-items-center rounded-full bg-caramel/25">
              <Star className="size-5 fill-caramel text-caramel" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-xl font-semibold">{brand.rating}</span>
              <span className="text-xs text-muted-foreground">{brand.reviewCount} Google reviews</span>
            </span>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}