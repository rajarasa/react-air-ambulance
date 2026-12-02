import { useEffect, useRef, useState } from 'react'

export default function LuxuryCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string>('')
  const [mode, setMode] = useState<'default' | 'call' | 'drag'>('default')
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
      const target = (e.target as HTMLElement | null)?.closest(
        'a, button, [data-cursor]'
      ) as HTMLElement | null
      if (target) {
        const href = target.getAttribute('href') || ''
        const explicit = target.dataset.cursor
        const inferred =
          href.startsWith('tel:')
            ? 'CALL'
            : target.tagName === 'A'
            ? 'EXPLORE'
            : 'VIEW'
        const nextLabel = explicit || inferred
        setLabel(nextLabel)
        setMode(nextLabel === 'CALL' ? 'call' : nextLabel === 'DRAG' ? 'drag' : 'default')
      } else {
        setLabel('')
        setMode('default')
      }
    }

    const onLeaveDoc = () => setVisible(false)

    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      }
      raf = window.requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeaveDoc)
    raf = window.requestAnimationFrame(loop)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeaveDoc)
    }
  }, [])

  if (!enabled || !visible) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[200]" aria-hidden="true">
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full transition-opacity duration-150 ${
          label ? 'opacity-0' : 'bg-crimson opacity-100'
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-all duration-200 ${
          label
            ? mode === 'call'
              ? '-ml-9 -mt-9 h-[72px] w-[72px] border-crimson bg-crimson text-white shadow-lg'
              : '-ml-9 -mt-9 h-[72px] w-[72px] border-crimson/70 bg-obsidian/90 text-white shadow-lg'
            : '-ml-4 -mt-4 h-8 w-8 border-ink/35 bg-transparent'
        }`}
      >
        {label && (
          <span className="font-mono text-[8.5px] font-bold uppercase tracking-[0.2em]">
            {label}
          </span>
        )}
      </div>
    </div>
  )
}
