export type BusinessId = 'supermarket' | 'chitfunds'

interface BrandMarkProps {
  variant: BusinessId
  className?: string
}

export function BrandMark({ variant, className = 'w-10 h-10' }: BrandMarkProps) {
  const ringClass =
    variant === 'supermarket'
      ? 'ring-[#D4783B]/55 border-[#0D2E20]/15'
      : 'ring-[#B98D5A]/70 border-white/20'

  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-xl bg-white p-0.5 border ring-1 shadow-sm shrink-0 ${ringClass} ${className}`}
    >
      <img
        src="./images/ashritha-logo.jpg"
        alt="Ashritha Group Logo"
        className="w-full h-full object-contain"
      />
    </span>
  )
}
