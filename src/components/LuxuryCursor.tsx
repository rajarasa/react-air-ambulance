import { useEffect, useRef, useState } from 'react'

export default function LuxuryCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string>('')
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setEnabled(true)

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf = 0

    const onMove = (e: MouseEvent) => {
      setVisible(true)
      mx = e.clientX
      my = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`
      }
      const target = (e.target as HTMLElement | null)?.closest('a, button, [data-cursor]') as HTMLElement | null
      if (target) {
        setLabel(target.dataset.cursor || (target.tagName === 'A' ? 'OPEN' : 'VIEW'))
      } else {
        setLabel('')
      }
    }

    const loop = () => {
      rx += (mx - rx) * 0.16
      ry += (my - ry) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      }
      raf = window.requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = window.requestAnimationFrame(loop)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  if (!enabled || !visible) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[200]" aria-hidden="true">
      <div
        ref={dotRef}
        className="-ml-1 -mt-1 fixed left-0 top-0 h-2 w-2 rounded-full bg-crimson transition-opacity duration-200"
      />
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-all duration-200 ${
          label
            ? '-ml-8 -mt-8 h-16 w-16 border-crimson bg-crimson/10 backdrop-blur-[2px]'
            : '-ml-4 -mt-4 h-8 w-8 border-ink/30'
        }`}
      >
        {label && (
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-crimson">
            {label}
          </span>
        )}
      </div>
    </div>
  )
}
