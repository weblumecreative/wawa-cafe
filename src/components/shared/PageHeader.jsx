import Container from "./Container"
import Reveal from "./Reveal"

// Big editorial header used at the top of inner pages
export default function PageHeader({ eyebrow, title, accent, text }) {
  return (
    <header className="grain relative overflow-hidden bg-paper pt-40 pb-20 sm:pt-48 sm:pb-28">
      <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-mawa/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-forest/10 blur-3xl" />
      <Container className="relative">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display-xl mt-5 max-w-5xl">
            {title} {accent && <em className="text-mawa">{accent}</em>}
          </h1>
          {text && <p className="mt-8 max-w-xl text-lg text-roast/80">{text}</p>}
        </Reveal>
      </Container>
    </header>
  )
}