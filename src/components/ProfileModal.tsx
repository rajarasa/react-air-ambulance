import { createPortal } from 'react-dom'
import { MapPin, X } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_TEL } from '../data/content'
import { Img } from './ui'

export type ProfileModalPerson = {
  initials: string
  photo: string
  name: string
  title: string
  badge: string
  location?: string
  quote?: string
  bio: string
  certs: string[]
  tags: string[]
}

export default function ProfileModal({
  person,
  onClose,
  onConsult,
}: {
  person: ProfileModalPerson | null
  onClose: () => void
  onConsult: () => void
}) {
  if (!person) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${person.name} profile`}
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-ink/15 bg-white text-ink shadow-2xl md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white text-ink shadow-sm transition hover:bg-ink hover:text-white"
        >
          <X size={16} />
        </button>

        <div className="bg-stone md:col-span-5">
          <Img
            name={person.photo}
            alt={person.name}
            className="h-72 w-full object-cover object-top md:h-full md:min-h-[420px]"
            fallback={person.initials}
          />
        </div>

        <div className="flex max-h-[90vh] flex-col justify-between overflow-y-auto p-6 sm:p-8 md:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 pr-8">
              <span className="inline-block rounded-full bg-crimson px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                {person.badge}
              </span>
              {person.location && (
                <span className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-stone px-3 py-0.5 font-mono text-[10px] font-semibold text-ink">
                  <MapPin size={10} className="text-crimson" /> {person.location}
                </span>
              )}
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-ink">{person.name}</h3>
            <p className="mt-1 font-mono text-xs font-medium text-warmgrey">{person.title}</p>

            {person.quote && (
              <blockquote className="mt-4 border-l-2 border-crimson bg-stone/70 p-4 text-sm italic leading-relaxed text-ink">
                &ldquo;{person.quote}&rdquo;
              </blockquote>
            )}

            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-ink/90 sm:text-base">
              {person.bio.split('\n\n').map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {person.certs.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-emerald-800"
                >
                  {c}
                </span>
              ))}
              {person.tags.map((t) => (
                <span key={t} className="tag-light">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-ink/10 pt-5">
            <a href={PHONE_TEL} className="btn-crimson">
              24/7 Dispatch · {PHONE_DISPLAY}
            </a>
            <button type="button" onClick={onConsult} className="btn-outline-light">
              Request Consultation
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
