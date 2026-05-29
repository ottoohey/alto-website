'use client'

import { useState, useEffect, useRef } from 'react'

export default function NavLogo() {
  const [scrolled, setScrolled] = useState(false)
  const fullRef = useRef<HTMLSpanElement>(null)
  const shortRef = useRef<HTMLSpanElement>(null)
  const [widths, setWidths] = useState<{ full: number; short: number } | null>(null)

  useEffect(() => {
    if (fullRef.current && shortRef.current) {
      setWidths({
        full: fullRef.current.offsetWidth,
        short: shortRef.current.offsetWidth,
      })
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <span
      className="font-serif text-xl relative inline-block overflow-hidden whitespace-nowrap"
      style={{
        width: widths ? (scrolled ? widths.short : widths.full) : undefined,
        transition: 'width 0.5s ease',
      }}
    >
      <span
        ref={fullRef}
        className="inline-block"
        style={{ transition: 'opacity 0.5s ease', opacity: scrolled ? 0 : 1 }}
      >
        a little more obvious.
      </span>
      <span
        ref={shortRef}
        className="absolute left-0 inset-y-0 flex items-center"
        style={{ transition: 'opacity 0.5s ease', opacity: scrolled ? 1 : 0 }}
      >
        almo.
      </span>
    </span>
  )
}
