import { useRef, useState } from 'react'

export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  type = 'button',
  ...props
}) {
  const btnRef = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !window.matchMedia('(pointer: fine)').matches)
    ) {
      return
    }
    const el = btnRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    setOffset({ x: dx * strength, y: dy * strength })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <button
      ref={btnRef}
      type={type}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 120ms ease-out',
      }}
      className={className}
      {...props}
    >
      {children}
    </button>
  )
}
