import { useState } from "react"
import { Send } from "lucide-react"
import { contactTopics, contactLink } from "@/config"

const field =
  "w-full rounded-2xl border border-sand bg-card px-5 py-3.5 text-sm outline-none transition-shadow placeholder:text-roast/40 focus:ring-2 focus:ring-mawa/40"

export default function ContactForm() {
  const [name, setName] = useState("")
  const [topic, setTopic] = useState(contactTopics[0])
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) {
      setError("Please add your name and a message.")
      return
    }
    setError("")
    window.open(
      contactLink({ name: name.trim(), topic, message: message.trim() }),
      "_blank",
      "noopener"
    )
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-[2rem] border border-sand bg-card p-7 shadow-sm sm:p-10"
    >
      <p className="eyebrow">Say selam</p>
      <h2 className="mt-2 text-4xl sm:text-5xl">Send us a message.</h2>
      <p className="mt-3 text-muted-foreground">
        It opens WhatsApp with everything filled in. Just press send.
      </p>

      <div className="mt-8 space-y-5">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className={field}
          autoComplete="name"
        />

        <div>
          <p className="mb-2.5 text-sm font-semibold">What is it about?</p>
          <div className="flex flex-wrap gap-2">
            {contactTopics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  topic === t
                    ? "border-mawa bg-mawa text-cream"
                    : "border-sand hover:border-mawa hover:text-mawa"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us a little more: date, time, group size, anything…"
          rows={5}
          className={`${field} resize-none`}
        />

        {error && <p className="text-sm text-error">{error}</p>}

        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-mawa py-4 font-semibold text-cream transition-colors hover:bg-espresso"
        >
          Send on WhatsApp
          <Send className="size-4.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </form>
  )
}