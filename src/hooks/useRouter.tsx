import { useLayoutEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getLenis, scrollToHash } from './useLenis'

/**
 * Resets Lenis and native scroll immediately on every route change and refreshes
 * ScrollTrigger after mount. Unmounting components revert their own gsap.context()
 * via useLayoutEffect cleanup before React removes DOM nodes.
 */
export function RouteScrollManager() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0

    let rafId = 0
    let timerId = 0

    rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh(true)
      timerId = window.setTimeout(() => {
        ScrollTrigger.refresh(true)
        if (hash) scrollToHash(hash)
      }, 100)
    })

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(timerId)
    }
  }, [pathname, hash])

  return null
}

/**
 * Convenience navigation hook powered by react-router-dom.
 */
export function useRouter() {
  const { pathname } = useLocation()
  const routerNavigate = useNavigate()

  const navigate = (to: string) => {
    if (to.startsWith('#')) {
      if (pathname !== '/') {
        routerNavigate('/' + to)
      } else {
        scrollToHash(to)
      }
      return
    }
    const [targetRoute, hashPart] = to.split('#')
    if (targetRoute === pathname && hashPart) {
      ScrollTrigger.refresh()
      window.requestAnimationFrame(() => scrollToHash('#' + hashPart))
      return
    }
    if (targetRoute === pathname && !hashPart) {
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(0, { duration: 0.9 })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    routerNavigate(to)
  }

  return { path: pathname, navigate }
}
