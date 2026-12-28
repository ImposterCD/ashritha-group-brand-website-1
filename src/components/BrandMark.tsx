export type BusinessId = 'supermarket' | 'chitfunds'

interface BrandMarkProps {
  variant: BusinessId
  className?: string
}

export function BrandMark({ variant, className = 'w-9 h-9' }: BrandMarkProps) {
  if (variant === 'supermarket') {
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="14" fill="#0D2E20" />
        <rect
          x="2.5"
          y="2.5"
          width="35"
          height="35"
          rx="11.5"
          stroke="#D4783B"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />
        <path
          d="M20 9.5L28.5 28.5H24.6L22.9 24.4H17.1L15.4 28.5H11.5L20 9.5ZM21.6 21.1L20 16.9L18.4 21.1H21.6Z"
          fill="#F4F7F2"
        />
        <circle cx="20" cy="31" r="1.7" fill="#D4783B" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="6" fill="#0B192C" />
      <rect
        x="2.5"
        y="2.5"
        width="35"
        height="35"
        rx="4"
        stroke="#B98D5A"
        strokeOpacity="0.8"
        strokeWidth="1.2"
      />
      <path
        d="M20 9L29 29H25L23.1 24.6H16.9L15 29H11L20 9ZM21.7 21.2L20 16.8L18.3 21.2H21.7Z"
        fill="#F3F5F9"
      />
      <rect x="13" y="30.6" width="14" height="1.6" rx="0.8" fill="#B98D5A" />
    </svg>
  )
}
