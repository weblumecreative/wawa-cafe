import { BrowserRouter } from "react-router-dom"
import { CartProvider } from "@/context/CartContext"
import ScrollToTop from "@/components/shared/ScrollToTop"
import AppRoutes from "@/routes/AppRoutes"

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <ScrollToTop />
        <AppRoutes />
      </CartProvider>
    </BrowserRouter>
  )
}