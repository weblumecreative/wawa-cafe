import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import Container from "@/components/shared/Container"
import SmartImage from "@/components/shared/SmartImage"
import Lightbox from "./Lightbox"
import { gallery, galleryTags } from "@/config"

const shapes = {
  tall: "aspect-3/4",
  square: "aspect-square",
  wide: "aspect-4/3",
}

export default function GalleryGrid() {
  const [tag, setTag] = useState("all")
  const [index, setIndex] = useState(null)

  const items = useMemo(
    () => (tag === "all" ? gallery : gallery.filter((g) => g.tag === tag)),
    [tag]
  )

  return (
    <section className="py-16 sm:py-24">
      <Container>
        {/* filter chips */}
        <div className="flex flex-wrap justify-center gap-2">
          {galleryTags.map((t) => {
            const active = tag === t.id
            return (
              <button
                key={t.id}
                onClick={() => setTag(t.id)}
                className="relative rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                {active && (
                  <motion.span
                    layoutId="gallery-pill"
                    className="absolute inset-0 rounded-full bg-espresso"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className={`relative z-10 transition-colors ${
                    active ? "text-cream" : "text-espresso hover:text-mawa"
                  }`}
                >
                  {t.label}
                </span>
              </button>
            )
          })}
        </div>

        {/* masonry (CSS columns); key re-plays the entrance when filter changes */}
        <div key={tag} className="mt-12 columns-2 gap-3 sm:gap-5 lg:columns-3">
          {items.map((g, i) => (
            <motion.button
              key={g.full}
              type="button"
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative mb-3 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-2xl sm:mb-5 sm:rounded-3xl"
            >
              <SmartImage
                src={g.src}
                alt={g.caption}
                className={shapes[g.shape] || shapes.square}
                imgClassName="transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-espresso/80 to-transparent p-4 pt-12 text-left text-sm font-medium text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                {g.caption}
              </span>
            </motion.button>
          ))}
        </div>
      </Container>

      <Lightbox
        items={items}
        index={index}
        onClose={() => setIndex(null)}
        onIndex={setIndex}
      />
    </section>
  )
}