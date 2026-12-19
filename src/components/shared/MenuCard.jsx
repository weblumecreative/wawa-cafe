import { useState } from "react"
import { Check, Plus } from "lucide-react"
import SmartImage from "./SmartImage"
import { useCart } from "@/context/CartContext"
import { formatPrice } from "@/config"

// onOpen is optional: when given, tapping the photo opens the item popup
export default function MenuCard({ item, onOpen }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    add(item.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 1300)
  }

  const Wrapper = onOpen ? "button" : "div"
  const wrapperProps = onOpen
    ? { type: "button", onClick: () => onOpen(item), "aria-label": `View ${item.name}` }
    : {}

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-18px_rgba(42,24,16,0.35)] sm:rounded-3xl">
      <Wrapper
        {...wrapperProps}
        className={`relative block w-full ${onOpen ? "cursor-zoom-in" : ""}`}
      >
        <SmartImage
          src={item.image}
          alt={item.name}
          className="aspect-square sm:aspect-4/3"
          imgClassName="transition-transform duration-700 group-hover:scale-110"
        />
        {item.tags?.[0] && (
          <span className="absolute top-2 left-2 max-w-[75%] truncate rounded-full bg-cream/90 px-2 py-0.5 text-[9px] font-bold tracking-wide text-mawa uppercase backdrop-blur sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
            {item.tags[0]}
          </span>
        )}
        <span className="absolute right-2 bottom-2 rounded-full bg-espresso px-2.5 py-1 text-xs font-semibold text-cream sm:right-3 sm:bottom-3 sm:px-3 sm:text-sm">
          {formatPrice(item.price)}
        </span>
      </Wrapper>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="text-base leading-tight sm:text-lg">{item.name}</h3>
        {item.nameAm && (
          <span className="font-amharic text-xs text-roast/60">{item.nameAm}</span>
        )}
        <p className="mt-1.5 line-clamp-2 flex-1 text-xs text-muted-foreground sm:text-[13px]">
          {item.description}
        </p>

        <button
          onClick={handleAdd}
          className={`mt-3 inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-all sm:mt-4 sm:text-sm ${
            added
              ? "border-forest bg-forest text-cream"
              : "border-espresso/15 hover:border-mawa hover:bg-mawa hover:text-cream"
          }`}
        >
          {added ? <Check className="size-3.5 sm:size-4" /> : <Plus className="size-3.5 sm:size-4" />}
          {added ? (
            "Added"
          ) : (
            <>
              Add<span className="hidden sm:inline"> to order</span>
            </>
          )}
        </button>
      </div>
    </article>
  )
}