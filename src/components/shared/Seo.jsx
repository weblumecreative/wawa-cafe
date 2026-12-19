import { useEffect } from "react"
import { seo, siteUrl } from "@/config"

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

export default function Seo({ title, description, path = "" }) {
  useEffect(() => {
    const full = title ? `${title} | ${seo.titleSuffix}` : document.title
    document.title = full
    if (description) {
      setMeta("name", "description", description)
      setMeta("property", "og:description", description)
      setMeta("name", "twitter:description", description)
    }
    setMeta("property", "og:title", full)
    setMeta("name", "twitter:title", full)
    setMeta("property", "og:url", siteUrl + path)
  }, [title, description, path])

  return null
}