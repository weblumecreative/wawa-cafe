import useOpenStatus from "@/hooks/useOpenStatus"

export default function OpenStatus({ className = "" }) {
  const { isOpen, label } = useOpenStatus()
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-sand bg-cream/80 px-3.5 py-1.5 text-xs font-semibold text-espresso backdrop-blur ${className}`}
    >
      <span className="relative flex size-2.5">
        {isOpen && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-70" />
        )}
        <span
          className={`relative inline-flex size-2.5 rounded-full ${
            isOpen ? "bg-success" : "bg-error"
          }`}
        />
      </span>
      {label}
    </span>
  )
}