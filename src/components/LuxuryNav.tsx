import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Mail, MessageCircle, PhoneCall, Radio, X } from 'lucide-react'
import {
  EMAIL,
  LOCATION_CORRIDORS,
  PHONE_DISPLAY,
  PHONE_TEL,
  SERVICES,
  WHATSAPP,
  img,
} from '../data/content'
import { useRouter } from '../hooks/useRouter'

const PRIMARY_LINKS = [
  { num: '01', label: 'Home', to: '/', panel: 'default' as const },
  { num: '02', label: 'About Us', to: '/about', panel: 'default' as const },
  { num: '03', label: 'Services', to: '/services', panel: 'services' as const },
  { num: '04', label: 'Our Locations', to: '/#coverage', panel: 'locations' as const },
  { num: '05', label: 'Flying Doctors', to: '/doctors', panel: 'default' as const },
  { num: '06', label: 'ICU Equipment', to: '/equipment', panel: 'default' as const },
  { num: '07', label: 'Reviews & Stories', to: '/#reviews', panel: 'default' as const },
  { num: '08', label: 'Contact Us', to: '/contact', panel: 'default' as const },
]

const CHAPTERS = [
  { id: 'top', label: '01 PORTAL' },
  { id: 'services', label: '02 SERVICES' },
  { id: 'doctors', label: '03 DOCTORS' },
  { id: 'equipment', label: '04 ICU' },
  { id: 'fleet', label: '05 CAPABILITIES' },
  { id: 'coverage', label: '06 GLOBAL' },
  { id: 'reviews', label: '07 STORIES' },
  { id: 'contact', label: '08 COORDINATE' },
]

export function BrandLockup({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-ink/15 bg-white p-0.5 shadow-sm sm:h-9 sm:w-9">
        <img
          src={img('react-air-ambulance-logo.png')}
          alt="REACT Air Ambulance emblem"
          className="h-full w-full object-contain"
        />
      </div>
      <div className="text-left leading-none">
        <div
          className={`flex items-center font-display text-[15px] font-extrabold tracking-[0.16em] sm:text-[17px] ${
            dark ? 'text-white' : 'text-ink'
          }`}
        >
          <span>RE</span>
          {/* Exact Logo ECG-Pulse 'A' */}
          <svg
            viewBox="0 0 28 24"
            className="mx-[1px] -mt-[1px] h-[16px] w-[19px] shrink-0 sm:h-[18px] sm:w-[21px]"
            fill="none"
            aria-label="A"
          >
            <path
              d="M3 21L12.6 3h2.8L25 21"
              stroke="#C81E1E"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.5 16h3.8l1.6-4.2 2 7.2 1.9-5.2 1.3 2.2h4.2"
              stroke="#C81E1E"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>CT</span>
        </div>
        <div className="mt-0.5 flex items-center gap-1 font-display text-[7.5px] font-bold uppercase tracking-[0.2em] text-crimson sm:text-[8px]">
          <span className="h-[1px] w-2 bg-crimson" />
          <span>AIR AMBULANCE</span>
          <span className="h-[1px] w-2 bg-crimson" />
        </div>
      </div>
    </div>
  )
}

export default function LuxuryNav() {
  const { path, navigate } = useRouter()
  const [open, setOpen] = useState(false)
  const [rightPanel, setRightPanel] = useState<'default' | 'services' | 'locations'>('default')
  const [regionTab, setRegionTab] = useState(LOCATION_CORRIDORS[0].id)
  const [activeChapter, setActiveChapter] = useState('top')

  useEffect(() => {
    if (path !== '/') return
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.4
      let current = 'top'
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id)
        if (el && el.offsetTop <= y) current = ch.id
      }
      setActiveChapter(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [path])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (to: string) => {
    setOpen(false)
    navigate(to)
  }

  const activeRegion =
    LOCATION_CORRIDORS.find((c) => c.id === regionTab) ?? LOCATION_CORRIDORS[0]

  return (
    <>
      {/* Floating Minimal Perimeter Bar — Solid Pure White Pills Always Crisp Over Light & Obsidian */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[120]">
        <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-4">
          <button
            onClick={() => go('/')}
            data-cursor="HOME"
            className="pointer-events-auto flex shrink-0 items-center rounded-full border border-ink/15 bg-white py-1 pl-1.5 pr-3 shadow-[0_8px_28px_rgba(17,17,19,0.12)] transition hover:border-ink/35 sm:py-1.5 sm:pl-2 sm:pr-4"
            aria-label="REACT Air Ambulance home"
          >
            <BrandLockup />
          </button>

          <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href={PHONE_TEL}
              data-cursor="CALL"
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-2.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink shadow-[0_8px_28px_rgba(11,29,58,0.12)] transition hover:border-crimson hover:bg-crimson hover:text-white sm:gap-2 sm:px-4 sm:py-2.5 sm:text-[11px] sm:tracking-[0.14em]"
            >
              <span className="h-2 w-2 rounded-full bg-crimson pulse-crimson" />
              <PhoneCall size={12} />
              <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
              <span className="sm:hidden">Call</span>
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              data-cursor={open ? 'CLOSE' : 'MENU'}
              aria-label={open ? 'Close navigation drawer' : 'Open navigation drawer'}
              aria-expanded={open}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] shadow-[0_8px_28px_rgba(17,17,19,0.12)] transition sm:gap-2.5 sm:px-5 sm:py-2.5 sm:text-[11px] sm:tracking-[0.18em] ${
                open
                  ? 'border-white/25 bg-obsidian text-white'
                  : 'border-ink/15 bg-white text-ink hover:border-ink'
              }`}
            >
              {open ? (
                <>
                  <span>CLOSE</span>
                  <X size={14} />
                </>
              ) : (
                <>
                  <span className="flex flex-col gap-1">
                    <span className="block h-[1.5px] w-3.5 bg-current sm:w-4" />
                    <span className="block h-[1.5px] w-3.5 bg-current sm:w-4" />
                  </span>
                  <span>MENU</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fixed Bottom-Right Crisp Vector WhatsApp Icon */}
      {!open && (
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          data-cursor="WHATSAPP"
          aria-label="Chat on WhatsApp"
          className="whatsapp-attention fixed bottom-5 right-5 z-[115] flex h-13 w-13 items-center justify-center rounded-full border-2 border-white bg-[#25D366] text-white shadow-[0_10px_28px_rgba(11,29,58,0.28)] transition hover:scale-105 hover:bg-[#1FB858] sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
        >
          <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
            <path d="M16.01 3.2C8.95 3.2 3.2 8.94 3.2 16c0 2.25.59 4.46 1.71 6.41L3.1 28.8l6.55-1.72A12.76 12.76 0 0 0 16.01 28.8C23.06 28.8 28.8 23.06 28.8 16S23.06 3.2 16.01 3.2Zm0 23.38c-2.06 0-4.08-.55-5.84-1.6l-.42-.25-3.89 1.02 1.04-3.79-.27-.44a10.56 10.56 0 0 1-1.62-5.52c0-5.85 4.76-10.61 10.61-10.61 5.85 0 10.61 4.76 10.61 10.61 0 5.85-4.76 10.58-10.22 10.58Zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.1-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
          </svg>
        </a>
      )}

      {/* Non-intrusive Compact Dot Rail shown only on Ultra-Wide (>=1536px) where margin exists outside 1440px content */}
      {path === '/' && !open && (
        <aside
          aria-label="Flight chapter progress"
          className="pointer-events-auto fixed right-3 top-1/2 z-[110] hidden -translate-y-1/2 flex-col items-center gap-3.5 rounded-full border border-ink/10 bg-white/90 px-1.5 py-3 shadow-sm backdrop-blur-md 2xl:flex"
        >
          {CHAPTERS.map((ch) => {
            const isCurrent = activeChapter === ch.id
            return (
              <button
                key={ch.id}
                onClick={() => navigate(`#${ch.id}`)}
                aria-label={ch.label}
                className="group relative flex items-center justify-center p-0.5"
              >
                <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-full bg-obsidian px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-widest text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                  {ch.label}
                </span>
                <span
                  className={`block rounded-full transition-all ${
                    isCurrent
                      ? 'h-3.5 w-2 bg-crimson'
                      : 'h-2 w-2 bg-warmgrey/45 group-hover:scale-125 group-hover:bg-ink'
                  }`}
                />
              </button>
            )
          })}
        </aside>
      )}

      {/* Full-Screen Luxury Split Architectural Drawer — Viewport-Locked Fit (Zero Cut-off on 720p/768p/1080p) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[150] flex h-dvh flex-col overflow-y-auto bg-obsidian text-alabaster lg:overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="REACT Navigation Menu"
          >
            {/* Compact Top Drawer Header */}
            <div className="mx-auto flex w-full max-w-[1440px] shrink-0 items-center justify-between border-b border-white/[0.08] px-4 py-3 sm:px-8 sm:py-4">
              <button onClick={() => go('/')} aria-label="REACT Home">
                <BrandLockup dark />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white transition hover:border-crimson hover:bg-crimson sm:px-5 sm:text-[11px]"
              >
                CLOSE <X size={14} />
              </button>
            </div>

            {/* Split Architectural Columns Sized Cleanly Inside Viewport */}
            <div className="mx-auto grid w-full max-w-[1440px] flex-1 lg:min-h-0 lg:grid-cols-12">
              {/* Left Column: All 8 Primary Links Fit Cleanly in 1 Screen */}
              <div className="flex flex-col justify-between border-b border-white/[0.08] px-4 py-4 sm:px-8 sm:py-6 lg:col-span-5 lg:border-b-0 lg:border-r lg:py-6">
                <ul className="divide-y divide-white/[0.06]">
                  {PRIMARY_LINKS.map((item) => {
                    const active =
                      (item.to === '/' && path === '/') ||
                      (item.to !== '/' && !item.to.includes('#') && path.startsWith(item.to))
                    const panelActive = item.panel !== 'default' && rightPanel === item.panel

                    return (
                      <li
                        key={item.label}
                        onMouseEnter={() => setRightPanel(item.panel)}
                      >
                        <div className="flex items-center justify-between">
                          <button
                            onClick={() => {
                              if (item.panel !== 'default' && window.innerWidth < 1024) {
                                setRightPanel(rightPanel === item.panel ? 'default' : item.panel)
                              } else {
                                go(item.to)
                              }
                            }}
                            className={`group flex flex-1 items-baseline gap-3.5 py-2 text-left transition sm:py-2.5 ${
                              active || panelActive ? 'text-white' : 'text-silver hover:text-white'
                            }`}
                          >
                            <span className="font-mono text-[11px] text-crimson">{item.num}</span>
                            <span
                              className="font-display font-light tracking-[-0.02em] transition-transform duration-200 group-hover:translate-x-2"
                              style={{ fontSize: 'clamp(1.2rem, 2.7vh, 1.95rem)' }}
                            >
                              {item.label}
                            </span>
                          </button>

                          {item.panel !== 'default' && (
                            <button
                              onClick={() => setRightPanel(item.panel)}
                              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest transition ${
                                panelActive
                                  ? 'border-crimson bg-crimson text-white'
                                  : 'border-white/15 text-silver hover:text-white'
                              }`}
                            >
                              {item.panel === 'services' ? '14' : '42'}
                            </button>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
                  <span className="flex items-center gap-1.5 text-white">
                    <Radio size={12} className="text-crimson" /> HYD 17.385° N / 78.487° E
                  </span>
                  <span>DGCA LICENSED · 24/7 OPS</span>
                </div>
              </div>

              {/* Right Dynamic Architectural Panel */}
              <div className="flex flex-col justify-between px-4 py-5 sm:px-8 sm:py-6 lg:col-span-7 lg:min-h-0 lg:overflow-y-auto lg:p-8">
                {rightPanel === 'services' && (
                  <div>
                    <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
                      <div>
                        <p className="eyebrow">14 Specialized Aeromedical Modules</p>
                        <h3 className="mt-1 font-display text-xl font-light text-white sm:text-2xl">
                          REACT Clinical Services
                        </h3>
                      </div>
                      <button
                        onClick={() => go('/services')}
                        className="font-mono text-xs uppercase tracking-wider text-crimson hover:underline"
                      >
                        View All →
                      </button>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {SERVICES.map((s) => (
                        <button
                          key={s.slug}
                          onClick={() => go(`/services/${s.slug}`)}
                          className="group flex items-center justify-between border border-white/[0.08] bg-obsidian-elevated px-3.5 py-2.5 text-left transition hover:border-crimson"
                        >
                          <div>
                            <div className="font-mono text-[9px] uppercase tracking-widest text-silver">
                              {s.n} · {s.group}
                            </div>
                            <div className="mt-0.5 text-xs font-medium text-white group-hover:text-crimson sm:text-sm">
                              {s.title}
                            </div>
                          </div>
                          <ArrowUpRight size={13} className="shrink-0 text-silver group-hover:text-crimson" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {rightPanel === 'locations' && (
                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
                      <div>
                        <p className="eyebrow">4 Region Corridors · 18+ Cities</p>
                        <h3 className="mt-1 font-display text-xl font-light text-white sm:text-2xl">
                          {activeRegion.heading}
                        </h3>
                      </div>
                      <button
                        onClick={() => go('/#coverage')}
                        className="font-mono text-xs uppercase tracking-wider text-crimson hover:underline"
                      >
                        3D Global Globe →
                      </button>
                    </div>

                    <div className="mb-4 flex flex-wrap gap-2">
                      {LOCATION_CORRIDORS.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => setRegionTab(c.id)}
                          className={`rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider transition ${
                            regionTab === c.id
                              ? 'border-crimson bg-crimson text-white'
                              : 'border-white/15 bg-obsidian-elevated text-silver hover:text-white'
                          }`}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                      {activeRegion.items.map((loc) => (
                        <button
                          key={loc.title}
                          onClick={() => go(`/locations/${loc.slug}`)}
                          className="group flex items-center justify-between border border-white/[0.08] bg-obsidian-elevated px-3 py-2 text-left text-xs text-silver transition hover:border-crimson hover:text-white"
                        >
                          <span>{loc.title}</span>
                          <ArrowUpRight size={12} className="shrink-0 text-crimson" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {rightPanel === 'default' && (
                  <div className="flex flex-1 flex-col justify-between gap-5">
                    <div>
                      <p className="eyebrow">24 / 7 / 365 Command Centre</p>
                      <h3
                        className="mt-2 font-display font-light leading-[1.08] text-white"
                        style={{ fontSize: 'clamp(1.6rem, 3.6vh, 2.75rem)' }}
                      >
                        Doctor-led <span className="font-bold">Flying ICU</span> readiness across India &amp; worldwide.
                      </h3>
                      <p className="mt-3 max-w-xl text-xs leading-relaxed text-silver sm:text-sm">
                        Hover or select <strong className="text-white">Services</strong> for all 14 aeromedical modules, or <strong className="text-white">Our Locations</strong> for our 4 regional evacuation corridors.
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <a
                        href={PHONE_TEL}
                        className="border border-white/[0.08] bg-obsidian-elevated p-4 transition hover:border-crimson"
                      >
                        <PhoneCall size={16} className="text-crimson" />
                        <div className="mt-2 font-mono text-[9.5px] uppercase tracking-widest text-silver">
                          Emergency Line
                        </div>
                        <div className="mt-0.5 font-mono text-sm font-bold text-white">{PHONE_DISPLAY}</div>
                      </a>

                      <a
                        href={WHATSAPP}
                        target="_blank"
                        rel="noreferrer"
                        className="border border-white/[0.08] bg-obsidian-elevated p-4 transition hover:border-white/35"
                      >
                        <MessageCircle size={16} className="text-white" />
                        <div className="mt-2 font-mono text-[9.5px] uppercase tracking-widest text-silver">
                          WhatsApp Desk
                        </div>
                        <div className="mt-0.5 font-mono text-sm font-bold text-white">Direct Chat →</div>
                      </a>

                      <a
                        href={`mailto:${EMAIL}`}
                        className="border border-white/[0.08] bg-obsidian-elevated p-4 transition hover:border-white/35"
                      >
                        <Mail size={16} className="text-white" />
                        <div className="mt-2 font-mono text-[9.5px] uppercase tracking-widest text-silver">
                          Operations Email
                        </div>
                        <div className="mt-0.5 truncate font-mono text-xs font-bold text-white">{EMAIL}</div>
                      </a>
                    </div>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-silver">
                    1,800+ MISSIONS · OWN FLEET · ZERO BROKERS
                  </span>
                  <button onClick={() => go('/contact')} className="btn-crimson !px-5 !py-2.5 !text-[11px]">
                    Request Quote <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
