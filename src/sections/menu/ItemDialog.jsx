import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import SmartImage from "@/components/shared/SmartImage"
import { useCart } from "@/context/CartContext"
import { getByCategory, formatPrice } from "@/config"

export default function ItemDialog({ item, onClose, onSelect }) {
  return (
    <Dialog open={!!item} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="grain gap-0 overflow-hidden rounded-[2rem] border-0 bg-cream p-0 sm:max-w-3xl">
        {item && <Body key={item.id} item={item} onClose={onClose} onSelect={onSelect} />}
      </DialogContent>
    </Dialog>
  )
}

function Body({ item, onClose, onSelect }) {
  const { add } = useCart()
  const [qty, setQty] = useState(1)

  // Pairing suggestion: coffee → sweet bake, anything else → coffee
  const pairCat = item.category === "coffee" ? "cakes" : "coffee"
  const pairs = getByCategory(pairCat).slice(0, 3)

  const handleAdd = () => {
    add(item.id, qty)
    onClose()
  }

  return (
    <div className="grid md:grid-cols-2">
      <SmartImage
        src={item.image}
        alt={item.name}
        className="aspect-square md:aspect-auto md:min-h-[30rem]"
      />

      <div className="relative flex flex-col p-7 sm:p-9">
        {item.tags?.length > 0 && (
          <div className="mb-3 flex gap-2">
            {item.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-mawa/10 px-3 py-1 text-[11px] font-bold tracking-wide text-mawa uppercase"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        <DialogTitle className="font-display text-4xl leading-tight">{item.name}</DialogTitle>
        {item.nameAm && (
          <p className="mt-1 font-amharic text-lg text-roast/60">{item.nameAm}</p>
        )}
        <DialogDescription className="mt-4 text-base text-roast/80">
          {item.description}
        </DialogDescription>

        <p className="mt-6 font-display text-4xl text-mawa">{formatPrice(item.price)}</p>

        {pairs.length > 0 && (
          <div className="mt-7">
            <p className="eyebrow mb-3">Pairs well with</p>
            <div className="flex flex-wrap gap-2">
              {pairs.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onSelect(p)}
                  className="flex items-center gap-2 rounded-full border border-sand bg-card py-1.5 pr-4 pl-1.5 text-sm transition-colors hover:border-mawa hover:text-mawa"
                >
                  <SmartImage src={p.image} alt="" className="size-8 rounded-full" />
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto flex items-center gap-3 pt-8">
          <div className="flex items-center gap-1 rounded-full border border-sand bg-card p-1.5">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease"
              className="grid size-9 place-items-center rounded-full hover:bg-sand"
            >
              <Minus className="size-4" />
            </button>
            <span className="w-6 text-center font-semibold">{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              aria-label="Increase"
              className="grid size-9 place-items-center rounded-full hover:bg-sand"
            >
              <Plus className="size-4" />
            </button>
          </div>
          <button
            onClick={handleAdd}
            className="flex-1 rounded-full bg-mawa py-3.5 font-semibold text-cream transition-colors hover:bg-espresso"
          >
            Add · {formatPrice(item.price * qty)}
          </button>
        </div>
      </div>
    </div>
  )
}