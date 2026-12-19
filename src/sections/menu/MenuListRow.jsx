import { useState } from "react"
import { Check, Plus } from "lucide-react"
import SmartImage from "@/components/shared/SmartImage"
import { useCart } from "@/context/CartContext"

// One line of the "printed menu" view: name ........ price
export default function MenuListRow({ item, onOpen }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    add(item.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div className="group flex items-start gap-4 py-6 sm:gap-6">
      <button
        onClick={() => onOpen(item)}
        aria-label={`View ${item.name}`}
        className="shrink-0 cursor-zoom-in"
      >
        <SmartImage
          src={item.image}
          alt=""
          className="size-20 rounded-full ring-2 ring-sand transition-all duration-500 group-hover:scale-110 group-hover:ring-mawa sm:size-24"
        />
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <h3 className="text-xl sm:text-3xl">{item.name}</h3>
          {item.nameAm && (
            <span className="hidden font-amharic text-sm text-roast/50 sm:inline">
              {item.nameAm}
            </span>
          )}
          <span className="mb-1.5 min-w-4 flex-1 border-b-2 border-dotted border-roast/30" />
          <span className="font-display text-xl text-mawa sm:text-3xl">{item.price}</span>
          <span className="-ml-1 text-xs text-roast/50">ETB</span>
        </div>
        <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">{item.description}</p>
        {item.tags?.length > 0 && (
          <div className="mt-2.5 flex gap-1.5">
            {item.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-forest/10 px-2.5 py-0.5 text-[11px] font-semibold text-forest uppercase"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={handleAdd}
        aria-label={`Add ${item.name} to order`}
        className={`grid size-11 shrink-0 place-items-center rounded-full transition-all ${
          added
            ? "bg-forest text-cream"
            : "bg-espresso text-cream hover:scale-110 hover:bg-mawa"
        }`}
      >
        {added ? <Check className="size-5" /> : <Plus className="size-5" />}
      </button>
    </div>
  )
}