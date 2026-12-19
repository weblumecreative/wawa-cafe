import { AnimatePresence, motion } from "framer-motion"
import Reveal from "@/components/shared/Reveal"
import Icon from "@/components/shared/Icon"
import MenuCard from "@/components/shared/MenuCard"
import MenuListRow from "./MenuListRow"

export default function MenuGroup({ group, view, onOpen }) {
  return (
    <section className="scroll-mt-40">
      <Reveal>
        <header className="flex items-center gap-4 border-b-2 border-espresso pb-5">
          <span className="grid size-14 place-items-center rounded-2xl bg-mawa text-cream">
            <Icon name={group.icon} className="size-7" />
          </span>
          <h2 className="text-4xl sm:text-6xl">{group.label}</h2>
          <span className="hidden font-amharic text-xl text-roast/50 sm:inline">
            {group.labelAm}
          </span>
          <span className="ml-auto font-display text-3xl text-roast/30 italic">
            {String(group.items.length).padStart(2, "0")}
          </span>
        </header>
      </Reveal>

      {view === "grid" ? (
<div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">          <AnimatePresence mode="popLayout">
            {group.items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <MenuCard item={item} onOpen={onOpen} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="mt-2 divide-y divide-sand/70">
          {group.items.map((item) => (
            <MenuListRow key={item.id} item={item} onOpen={onOpen} />
          ))}
        </div>
      )}
    </section>
  )
}