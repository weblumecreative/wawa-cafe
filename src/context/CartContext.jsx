import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { menu } from "@/config"

const CartContext = createContext(null)
const KEY = "mawa-cart"

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

export function CartProvider({ children }) {
  // Only { itemId: quantity } is stored. Names and prices are always read
  // fresh from config.js, so if you change a price or remove a product
  // the basket updates itself.
  const [qtys, setQtys] = useState(load)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(qtys))
    } catch {
      /* private mode: ignore */
    }
  }, [qtys])

  const add = useCallback(
    (id, n = 1) => setQtys((q) => ({ ...q, [id]: (q[id] || 0) + n })),
    []
  )
  const setQty = useCallback(
    (id, n) =>
      setQtys((q) => {
        const copy = { ...q }
        if (n <= 0) delete copy[id]
        else copy[id] = n
        return copy
      }),
    []
  )
  const clear = useCallback(() => setQtys({}), [])

  const lines = useMemo(
    () =>
      Object.entries(qtys)
        .map(([id, qty]) => ({
          item: menu.find((m) => m.id === id && m.available),
          qty,
        }))
        .filter((l) => l.item),
    [qtys]
  )
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const total = lines.reduce((s, l) => s + l.qty * l.item.price, 0)

  return (
    <CartContext.Provider
      value={{ lines, count, total, add, setQty, clear, open, setOpen }}
    >
      {children}
    </CartContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext)