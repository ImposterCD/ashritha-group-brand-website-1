import { useRef, useState, type ReactNode, type MouseEvent } from 'react'

interface Tilt3DProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  scale?: number
}

export function Tilt3D({
  children,
  className = '',
  maxTilt = 9,
  scale = 1.03,
}: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale(1)',
  })
  const [glare, setGlare] = useState<React.CSSProperties>({ opacity: 0 })

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rotateY = (x - 0.5) * maxTilt * 2
    const rotateX = (0.5 - y) * maxTilt * 2

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${scale})`,
      transition: 'transform 120ms ease-out',
    })
    setGlare({
      opacity: 1,
      background: `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.22), transparent 60%)`,
    })
  }

  const onLeave = () => {
    setStyle({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale(1)',
      transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
    })
    setGlare({ opacity: 0 })
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ ...style, transformStyle: 'preserve-3d' }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={glare}
        aria-hidden="true"
      />
    </div>
  )
}
