import { AnimatePresence, motion } from "framer-motion"
import { Minus, Plus, ShoppingBag, Trash2, MessageCircle } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import SmartImage from "./SmartImage"
import { useCart } from "@/context/CartContext"
import { cartLink, formatPrice } from "@/config"

export default function CartBar() {
  const { lines, count, total, setQty, clear, open, setOpen } = useCart()

  return (
    <>
      {/* floating pill */}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
        <AnimatePresence>
          {count > 0 && !open && (
            <motion.button
              initial={{ y: 90, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 90, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              onClick={() => setOpen(true)}
              className="pointer-events-auto flex items-center gap-4 rounded-full bg-espresso py-2.5 pr-6 pl-2.5 text-cream shadow-[0_20px_40px_-10px_rgba(42,24,16,0.55)] transition-colors hover:bg-mawa"
            >
              <span className="relative grid size-11 place-items-center rounded-full bg-mawa">
                <ShoppingBag className="size-5" />
                <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-cream text-[11px] font-bold text-espresso">
                  {count}
                </span>
              </span>
              <span className="font-semibold">View order</span>
              <span className="font-display text-lg text-caramel">{formatPrice(total)}</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* drawer */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="flex w-full flex-col gap-0 border-0 bg-cream p-0 sm:max-w-md">
          <SheetHeader className="border-b border-sand p-6 pr-14">
            <SheetTitle className="font-display text-3xl">Your order</SheetTitle>
            <SheetDescription>
              Review it, then send it to us on WhatsApp. We'll confirm the details.
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            {lines.length === 0 && (
              <p className="py-16 text-center text-muted-foreground">
                Your basket is empty. Add something tasty.
              </p>
            )}
            {lines.map(({ item, qty }) => (
              <div key={item.id} className="flex items-center gap-4">
                <SmartImage src={item.image} alt="" className="size-16 shrink-0 rounded-2xl" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{item.name}</p>
                  <p className="text-sm text-mawa">{formatPrice(item.price * qty)}</p>
                </div>
                <div className="flex items-center gap-1 rounded-full border border-sand bg-card p-1">
                  <button
                    onClick={() => setQty(item.id, qty - 1)}
                    aria-label="Decrease"
                    className="grid size-7 place-items-center rounded-full hover:bg-sand"
                  >
                    <Minus className="size-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm font-semibold">{qty}</span>
                  <button
                    onClick={() => setQty(item.id, qty + 1)}
                    aria-label="Increase"
                    className="grid size-7 place-items-center rounded-full hover:bg-sand"
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {lines.length > 0 && (
            <div className="space-y-4 border-t border-sand bg-paper p-6">
              <div className="flex items-baseline justify-between">
                <span className="text-muted-foreground">Total</span>
                <span className="font-display text-4xl">{formatPrice(total)}</span>
              </div>
              <a
                href={cartLink(lines)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-mawa py-4 font-semibold text-cream transition-colors hover:bg-espresso"
              >
                <MessageCircle className="size-5" />
                Send order on WhatsApp
              </a>
              <button
                onClick={clear}
                className="mx-auto flex items-center gap-1.5 text-sm text-muted-foreground hover:text-error"
              >
                <Trash2 className="size-4" />
                Clear order
              </button>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}