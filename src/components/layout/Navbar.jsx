import { useState } from "react"
import { NavLink } from "react-router-dom"
import { motion } from "framer-motion"
import { Menu as MenuIcon, ArrowUpRight } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import Logo from "./Logo"
import useScrolled from "@/hooks/useScrolled"
import { nav, contact, brand } from "@/config"

export default function Navbar() {
  const scrolled = useScrolled(30)
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={`flex w-full items-center justify-between rounded-full px-3 py-2 transition-all duration-500 sm:px-4 ${
          scrolled
            ? "max-w-4xl border border-sand/70 bg-cream/80 shadow-[0_8px_30px_-12px_rgba(42,24,16,0.25)] backdrop-blur-xl"
            : "max-w-7xl border border-transparent bg-transparent"
        }`}
      >
        <Logo />

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className="relative block rounded-full px-4 py-2 text-sm font-medium"
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-espresso"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span
                      className={`relative z-10 transition-colors ${
                        isActive ? "text-cream" : "text-espresso hover:text-mawa"
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="group hidden items-center gap-1.5 rounded-full bg-mawa px-5 py-2.5 text-sm font-semibold text-cream transition-all hover:bg-espresso sm:inline-flex"
          >
            Order now
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            onClick={() => setOpen(true)}
            className="grid size-11 place-items-center rounded-full bg-espresso text-cream md:hidden"
            aria-label="Open menu"
          >
            <MenuIcon className="size-5" />
          </button>
        </div>
      </nav>

      {/* Mobile slide-out menu */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="grain w-full border-0 bg-cream sm:max-w-sm">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>

          <div className="flex h-full flex-col justify-between p-8 pt-20">
            <ul className="space-y-2">
              {nav.map((item, i) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, x: 30 }}
                  animate={open ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block font-display text-5xl tracking-tight transition-colors ${
                        isActive ? "text-mawa italic" : "text-espresso hover:text-mawa"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>

            <div className="space-y-4">
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                className="btn btn-primary btn-lg w-full"
              >
                Order on WhatsApp
              </a>
              <p className="text-center text-sm text-muted-foreground">
                {brand.tagline}
              </p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}