import { motion } from 'framer-motion'
import { ArrowLeft, PhoneCall } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_TEL } from '../data/content'
import { useRouter } from '../hooks/useRouter'

export default function PageBanner({
  eyebrow,
  title,
  subtitle,
  routeLabel,
}: {
  eyebrow: string
  title: string
  subtitle: string
  routeLabel: string
}) {
  const { navigate } = useRouter()

  return (
    <section className="relative z-10 border-b border-ink/10 bg-alabaster pb-16 pt-28 text-ink sm:pb-20 sm:pt-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-y border-ink/10 bg-white/90 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em]">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 font-bold text-ink transition hover:text-crimson"
            >
              <ArrowLeft size={14} /> Home
            </button>
            <span className="text-warmgrey">
              REACT AIR AMBULANCE / <span className="font-bold text-crimson">{routeLabel}</span>
            </span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow mb-3">{eyebrow}</p>
              <h1
                className="font-display font-light leading-[0.98] tracking-[-0.03em] text-ink"
                style={{ fontSize: 'clamp(2.3rem, 5vw, 4.5rem)' }}
              >
                {title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-warmgrey sm:text-lg">{subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a href={PHONE_TEL} className="btn-crimson pulse-crimson">
                <PhoneCall size={14} /> 24/7 Call · {PHONE_DISPLAY}
              </a>
              <button onClick={() => navigate('/contact')} className="btn-outline-light">
                Get Quote
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
