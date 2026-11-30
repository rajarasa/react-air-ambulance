import { useState } from 'react'
import { Plus } from 'lucide-react'
import { FAQ_CATS, FAQS, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import { SectionHead } from './ui'

export default function FAQ() {
  const [cat, setCat] = useState('All Questions')
  const [open, setOpen] = useState<number | null>(0)
  const { navigate } = useRouter()
  const count = (c: string) => (c === 'All Questions' ? FAQS.length : FAQS.filter((f) => f.cat === c).length)
  const list = FAQS.map((f, idx) => ({ ...f, idx })).filter((f) => cat === 'All Questions' || f.cat === cat)

  return (
    <section id="faq" className="relative z-10 bg-alabaster py-24 text-ink lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHead
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          text="Everything families, hospitals, and insurance providers need to know about REACT Air Ambulance — answered by our medical team."
          center
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {FAQ_CATS.map((c) => (
            <button
              key={c}
              onClick={() => {
                setCat(c)
                setOpen(null)
              }}
              className={`rounded-full border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition ${
                cat === c
                  ? 'border-crimson bg-crimson text-white'
                  : 'border-ink/15 bg-white text-warmgrey hover:border-ink hover:text-ink'
              }`}
            >
              {c} <span className="opacity-70">{count(c)}</span>
            </button>
          ))}
        </div>

        <div className="divide-y divide-ink/10 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
          {list.map((f) => {
            const isOpen = open === f.idx
            return (
              <div key={f.idx}>
                <button
                  onClick={() => setOpen(isOpen ? null : f.idx)}
                  className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-alabaster/70 sm:p-6"
                  aria-expanded={isOpen}
                >
                  <span className="font-mono text-xs font-bold text-crimson">
                    {String(f.idx + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 font-display text-base font-bold text-ink sm:text-lg">{f.q}</span>
                  <Plus
                    size={18}
                    className={`shrink-0 text-ink transition-transform duration-200 ${
                      isOpen ? 'rotate-45 text-crimson' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="space-y-3 border-t border-ink/5 bg-alabaster/60 px-5 py-5 text-sm leading-relaxed text-warmgrey sm:px-6">
                    {f.a.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    <div className="flex flex-wrap gap-2 pt-3">
                      <a href={PHONE_TEL} className="btn-crimson !py-2.5">
                        {PHONE_DISPLAY}
                      </a>
                      <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-outline-light !py-2.5">
                        WhatsApp
                      </a>
                      <button onClick={() => navigate('/contact')} className="btn-outline-light !py-2.5">
                        Request Quote
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
