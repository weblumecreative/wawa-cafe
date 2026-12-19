import { useMemo, useState } from "react"
import { SearchX } from "lucide-react"
import PageHeader from "@/components/shared/PageHeader"
import Container from "@/components/shared/Container"
import DayHint from "@/sections/menu/DayHint"
import MenuToolbar from "@/sections/menu/MenuToolbar"
import MenuGroup from "@/sections/menu/MenuGroup"
import ItemDialog from "@/sections/menu/ItemDialog"
import { categories, getByCategory } from "@/config"
import Seo from "@/components/shared/Seo"

export default function Menu() {
  const [category, setCategory] = useState("all")
  const [query, setQuery] = useState("")
  const [view, setView] = useState("grid")
  const [selected, setSelected] = useState(null)

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return categories
      .filter((c) => category === "all" || c.id === category)
      .map((c) => ({
        ...c,
        items: getByCategory(c.id).filter(
          (i) =>
            !q ||
            [i.name, i.nameAm, i.description, ...(i.tags || [])]
              .filter(Boolean)
              .join(" ")
              .toLowerCase()
              .includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0)
  }, [category, query])

  const reset = () => {
    setQuery("")
    setCategory("all")
  }

  return (
    <>
    <Seo title="Menu" description="Coffee, fresh juice, breakfast, burgers, pizza, pasta and bakes. Build your order and send it on WhatsApp." path="/menu" />

      <PageHeader
        eyebrow="Eat & drink"
        title="The"
        accent="menu."
        text="From a buna ceremony to a stone-baked pizza. Tap anything to see more, add it to your order, and we'll take it from there."
      />

      <Container className="pt-8 pb-12">
        <div className="mb-6">
          <DayHint onPick={setCategory} />
        </div>

        <MenuToolbar
          category={category}
          setCategory={setCategory}
          query={query}
          setQuery={setQuery}
          view={view}
          setView={setView}
        />

        <div className="mt-16 space-y-24">
          {groups.map((g) => (
            <MenuGroup key={g.id} group={g} view={view} onOpen={setSelected} />
          ))}

          {groups.length === 0 && (
            <div className="py-24 text-center">
              <SearchX className="mx-auto size-14 text-roast/30" />
              <h3 className="mt-6 text-4xl">Nothing brewing here.</h3>
              <p className="mt-2 text-muted-foreground">
                We couldn't find "{query}". Try another word.
              </p>
              <button onClick={reset} className="btn btn-primary mt-6 rounded-full">
                Show full menu
              </button>
            </div>
          )}
        </div>
      </Container>

      <ItemDialog
        item={selected}
        onClose={() => setSelected(null)}
        onSelect={setSelected}
      />
    </>
  )
}