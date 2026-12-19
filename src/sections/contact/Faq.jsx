import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Container from "@/components/shared/Container"
import SectionHeading from "@/components/shared/SectionHeading"
import { faqs } from "@/config"

export default function Faq() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Good to know"
          title={
            <>
              Quick <em className="text-mawa">answers.</em>
            </>
          }
        />

        <Accordion type="single" collapsible defaultValue="item-0" className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              className="rounded-2xl border border-sand bg-card px-6 data-[state=open]:border-mawa/40 data-[state=open]:bg-paper"
            >
              <AccordionTrigger className="font-display text-xl hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  )
}