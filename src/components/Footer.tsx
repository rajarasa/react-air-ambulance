import { ArrowUpRight, Mail, MessageCircle, PhoneCall } from 'lucide-react'
import { EMAIL, FOOTER, FOOTER_SEO_CORRIDORS, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import { BrandLockup } from './LuxuryNav'

const FOOTER_LINKS: [string, string][] = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Services', '/services'],
  ['ICU Capabilities', '/fleet'],
  ['ICU Equipment', '/equipment'],
  ['Medical Team', '/doctors'],
  ['Patient Reviews', '/#reviews'],
  ['Contact & Quote', '/contact'],
]

export default function Footer() {
  const { navigate } = useRouter()

  return (
    <footer className="relative z-10 border-t border-white/10 bg-obsidian pb-24 pt-16 text-white md:pb-12">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <button
            onClick={() => navigate('/')}
            className="inline-block rounded-2xl border border-white/15 bg-obsidian-elevated px-4 py-3"
          >
            <BrandLockup dark />
          </button>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-silver">{FOOTER.blurb}</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.24em] text-crimson">{FOOTER.tag}</p>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-white">Navigation</h4>
          <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-silver">
            {FOOTER_LINKS.map(([l, to]) => (
              <li key={l}>
                <button onClick={() => navigate(to)} className="transition hover:text-white">
                  {l}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-white">Command Centre</h4>
          <ul className="mt-4 space-y-3 text-sm text-silver">
            <li>
              <a
                className="inline-flex items-center gap-2 rounded-full border border-crimson/40 bg-crimson/15 px-3.5 py-1.5 font-mono text-xs font-bold text-white transition hover:bg-crimson"
                href={PHONE_TEL}
              >
                <span className="h-2 w-2 rounded-full bg-crimson pulse-crimson" />
                <PhoneCall size={13} /> {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-obsidian-elevated px-3.5 py-1.5 font-mono text-xs font-bold text-white transition hover:border-crimson hover:bg-crimson"
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={13} /> WhatsApp Dispatch
              </a>
            </li>
            <li>
              <a className="inline-flex items-center gap-1.5 font-mono text-xs transition hover:text-white" href={`mailto:${EMAIL}`}>
                <Mail size={12} className="text-crimson" /> {EMAIL}
              </a>
            </li>
            <li>REACT Air Ambulance · Hyderabad &amp; Global</li>
          </ul>
        </div>
      </div>

      {/* Location-Based SEO Corridors & Landing Pages */}
      <div className="mx-auto mt-10 max-w-[1440px] border-t border-white/10 px-4 pt-8 sm:px-6">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-silver">
          Priority International Repatriation &amp; India Corridors
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {FOOTER_SEO_CORRIDORS.map((c) => (
            <button
              key={c.label}
              onClick={() => navigate(`/locations/${c.slug}`)}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-obsidian-elevated px-3 py-1.5 font-mono text-[11px] text-silver transition hover:border-crimson hover:text-white"
            >
              {c.label} <ArrowUpRight size={11} className="text-crimson" />
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1440px] flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 pt-6 font-mono text-[11px] text-silver sm:px-6">
        <span>{FOOTER.copyright}</span>
        <span className="flex items-center gap-2 uppercase tracking-wider text-white">
          <span className="h-2 w-2 rounded-full bg-crimson" /> 24/7 Flight Command Active
        </span>
      </div>
    </footer>
  )
}
