import { useState } from "react"
import { Coffee } from "lucide-react"

const WIDTHS = [400, 800, 1200]
const isUnsplash = (s) => typeof s === "string" && s.includes("images.unsplash.com")
const withWidth = (s, w) => s.replace(/([?&])w=\d+/, `$1w=${w}`)

// priority → load immediately (use for the hero image only)
// sizes    → tells the browser how wide the image is shown, e.g. "50vw"
export default function SmartImage({
  src,
  alt = "",
  className = "",
  imgClassName = "",
  priority = false,
  sizes,
}) {
  const [status, setStatus] = useState("loading")
  const srcSet =
    isUnsplash(src) && sizes
      ? WIDTHS.map((w) => `${withWidth(src, w)} ${w}w`).join(", ")
      : undefined

  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      {status !== "loaded" && (
        <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-sand to-paper">
          <Coffee
            className={`size-8 text-roast/30 ${status === "loading" ? "animate-pulse" : ""}`}
          />
        </div>
      )}
      {status !== "error" && (
        <img
          src={src}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
        />
      )}
    </div>
  )
}