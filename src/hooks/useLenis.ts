import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let instance: Lenis | null = null

export function getLenis() {
  return instance
}

export function scrollToHash(hash: string) {
  if (hash === '#top') {
    if (instance) instance.scrollTo(0, { duration: 0.9 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.querySelector(hash) as HTMLElement | null
  if (!el) return
  if (instance) instance.scrollTo(el, { offset: -72, duration: 0.9 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      lerp: 0.16,
      wheelMultiplier: 1.1,
      smoothWheel: true,
      syncTouch: false,
    })
    instance = lenis

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    let refreshTimer: number | null = null
    const scheduleRefresh = () => {
      if (refreshTimer) window.clearTimeout(refreshTimer)
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 140)
    }

    window.addEventListener('resize', scheduleRefresh, { passive: true })
    window.addEventListener('load', scheduleRefresh, { passive: true })

    const ro = new ResizeObserver(scheduleRefresh)
    ro.observe(document.body)

    return () => {
      ro.disconnect()
      if (refreshTimer) window.clearTimeout(refreshTimer)
      window.removeEventListener('load', scheduleRefresh)
      window.removeEventListener('resize', scheduleRefresh)
      gsap.ticker.remove(tick)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      instance = null
    }
  }, [])
}
