import { EMAIL, FOOTER, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import { BrandLockup } from './LuxuryNav'

const FOOTER_LINKS: [string, string][] = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Services', '/services'],
  ['Air Fleet', '/fleet'],
  ['ICU Equipment', '/equipment'],
  ['Medical Team', '/doctors'],
  ['Pay Online', '/pay-online'],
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
          <ul className="mt-4 space-y-2.5 text-sm text-silver">
            <li>
              Emergency:{' '}
              <a className="font-mono font-bold text-white transition hover:text-crimson" href={PHONE_TEL}>
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a className="transition hover:text-white" href={WHATSAPP} target="_blank" rel="noreferrer">
                WhatsApp Dispatch
              </a>
            </li>
            <li>
              <a className="font-mono text-xs transition hover:text-white" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
            <li>REACT Air Ambulance India</li>
          </ul>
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
