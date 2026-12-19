import Reveal from "./Reveal"

export default function SectionHeading({ eyebrow, title, text, align = "left" }) {
  const center = align === "center"
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h2>
      {text && <p className="mt-5 text-lg text-muted-foreground">{text}</p>}
    </Reveal>
  )
}