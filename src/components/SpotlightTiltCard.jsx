import React, { useRef, useState, useEffect } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function SpotlightTiltCard({
  children,
  className = '',
  highlight = false,
  as: Component = 'div',
  ...rest
}) {
  const cardRef = useRef(null)
  const reduced = useReducedMotion()
  const [isTouch, setIsTouch] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setIsTouch(window.matchMedia('(hover: none), (pointer: coarse)').matches)
    }
  }, [])

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el || reduced || isTouch) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--x', `${x}px`)
    el.style.setProperty('--y', `${y}px`)

    const px = x / rect.width - 0.5
    const py = y / rect.height - 0.5
    setTilt({
      rx: Number((-py * 8).toFixed(2)),
      ry: Number((px * 8).toFixed(2)),
    })
  }

  const handleMouseEnter = () => {
    if (!isTouch) setHovered(true)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    setTilt({ rx: 0, ry: 0 })
  }

  const transformStyle =
    !reduced && !isTouch && hovered
      ? {
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px)`,
        }
      : {
          transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        }

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={transformStyle}
      className={`group relative overflow-hidden transition-[transform,border-color,box-shadow,background-color] duration-200 ease-out will-change-transform ${
        highlight
          ? 'bg-gradient-to-b from-signal/15 via-white/[0.04] to-black/45 border border-signal/45 hover:border-signal shadow-[0_12px_36px_rgba(255,104,44,0.16)] hover:shadow-[0_18px_46px_rgba(255,104,44,0.28)]'
          : 'bg-white/[0.03] hover:bg-white/[0.055] border border-white/10 hover:border-signal/65 hover:shadow-[0_16px_42px_rgba(255,104,44,0.18)]'
      } ${className}`}
      {...rest}
    >
      {!reduced && !isTouch && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(360px circle at var(--x, 50%) var(--y, 50%), rgba(255, 104, 44, 0.18), transparent 65%)',
          }}
        />
      )}
      {children}
    </Component>
  )
}
