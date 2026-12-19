import { motion } from "framer-motion"
import { LayoutGrid, ScrollText, Search, X } from "lucide-react"
import Icon from "@/components/shared/Icon"
import { categories, getByCategory, getAvailableMenu } from "@/config"

const tabs = [
  { id: "all", label: "All", icon: "LayoutGrid" },
  ...categories,
]
const countOf = (id) =>
  id === "all" ? getAvailableMenu().length : getByCategory(id).length

export default function MenuToolbar({
  category, setCategory, query, setQuery, view, setView,
}) {
  return (
    <div className="sticky top-20 z-30 rounded-[2rem] border border-sand bg-cream/85 p-2.5 shadow-[0_12px_30px_-15px_rgba(42,24,16,0.3)] backdrop-blur-xl sm:top-22">
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
        {/* search */}
        <div className="relative lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-roast/50" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              if (e.target.value) setCategory("all") // search looks everywhere
            }}
            placeholder="Search coffee, pizza, ቡና…"
            className="w-full rounded-full border border-sand bg-card py-3 pr-10 pl-11 text-sm outline-none transition-shadow focus:ring-2 focus:ring-mawa/40"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 grid size-6 -translate-y-1/2 place-items-center rounded-full hover:bg-sand"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* category tabs with sliding pill */}
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabs.map((t) => {
              const active = category === t.id
              return (
                <button
                  key={t.id}
                  onClick={() => setCategory(t.id)}
                  className="relative shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold"
                >
                  {active && (
                    <motion.span
                      layoutId="cat-pill"
                      className="absolute inset-0 rounded-full bg-espresso"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span
                    className={`relative z-10 flex items-center gap-2 transition-colors ${
                      active ? "text-cream" : "text-espresso hover:text-mawa"
                    }`}
                  >
                    <Icon name={t.icon} className="size-4" />
                    {t.label}
                    <span
                      className={`text-xs ${active ? "text-caramel" : "text-roast/40"}`}
                    >
                      {countOf(t.id)}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* view toggle */}
          <div className="hidden shrink-0 gap-1 rounded-full bg-paper p-1 sm:flex">
            {[
              ["grid", LayoutGrid, "Cards"],
              ["list", ScrollText, "Printed menu"],
            ].map(([id, Ico, label]) => (
              <button
                key={id}
                onClick={() => setView(id)}
                aria-label={label}
                title={label}
                className={`grid size-9 place-items-center rounded-full transition-colors ${
                  view === id ? "bg-mawa text-cream" : "text-roast/60 hover:text-espresso"
                }`}
              >
                <Ico className="size-4.5" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}