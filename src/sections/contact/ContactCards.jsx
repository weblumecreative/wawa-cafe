import { Phone, MessageCircle, Mail, ArrowUpRight } from "lucide-react"
import Container from "@/components/shared/Container"
import Reveal from "@/components/shared/Reveal"
import { contact } from "@/config"

const cards = () => [
  {
    icon: Phone,
    label: "Call us",
    value: contact.phone,
    href: `tel:${contact.phone.replace(/\s/g, "")}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with us",
    href: `https://wa.me/${contact.whatsapp}`,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
]

export default function ContactCards() {
  return (
    <Container className="-mt-10 relative z-10">
      <div className="grid gap-4 md:grid-cols-3">
        {cards().map((c, i) => (
          <Reveal key={c.label} delay={i * 0.08}>
            <a
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noreferrer" : undefined}
              className="group flex items-center gap-4 rounded-[1.75rem] border border-sand bg-card p-5 shadow-lg transition-all duration-500 hover:-translate-y-1.5 hover:border-transparent hover:bg-espresso hover:text-cream"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-mawa text-cream">
                <c.icon className="size-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold tracking-widest text-muted-foreground uppercase group-hover:text-cream/60">
                  {c.label}
                </span>
                <span className="block truncate font-display text-xl">{c.value}</span>
              </span>
              <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        ))}
      </div>
    </Container>
  )
}