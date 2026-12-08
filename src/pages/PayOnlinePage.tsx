import { Check, Lock, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react'
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import PageBanner from './PageBanner'

export default function PayOnlinePage() {
  const { navigate } = useRouter()

  return (
    <>
      <PageBanner
        eyebrow="Rate Verification & Clinical Quote"
        title="Transparent Medical Transfer Quotes"
        subtitle="Online checkout is intentionally deferred until mission rates are clinically verified. Every transfer begins with physician assessment and an itemized written quote."
        routeLabel="RATE VERIFICATION"
      />

      <section className="relative z-10 bg-stone py-20 text-ink lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="card-light p-6 sm:p-10 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-crimson">
              <ShieldCheck size={16} /> Direct Coordinator Verification
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink">
              Why Automated Checkout Is Omitted
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-warmgrey sm:text-base">
              Every international or domestic medical transfer depends on real-time clinical acuity, route permits, airline stretcher clearance, and receiving hospital coordination. To ensure complete rate transparency, automated online payment gateways are deferred pending direct clinical verification.
            </p>

            <ul className="mt-6 space-y-3 border-t border-ink/10 pt-6 text-sm text-ink">
              <li className="flex items-start gap-3">
                <Check size={16} className="mt-0.5 shrink-0 text-crimson" />
                <span><strong>Step 1 — Medical Case Review:</strong> Share patient summary by Call or WhatsApp so our physicians determine safe transfer mode (Medical Escort, Stretcher, or Dedicated ICU).</span>
              </li>
              <li className="flex items-start gap-3">
                <Check size={16} className="mt-0.5 shrink-0 text-crimson" />
                <span><strong>Step 2 — Itemized Written Quote:</strong> Transparent all-inclusive quotation issued directly from {EMAIL} after verifying route costs.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check size={16} className="mt-0.5 shrink-0 text-crimson" />
                <span><strong>Step 3 — Verified Bank / Settlement Instructions:</strong> Settlement instructions are shared only after families review and approve the clinical plan.</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-ink/10 pt-6">
              <a href={PHONE_TEL} className="btn-crimson pulse-crimson">
                <PhoneCall size={14} /> Call Coordinator · {PHONE_DISPLAY}
              </a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-ink whatsapp-attention !bg-emerald-600 hover:!bg-emerald-700">
                <MessageCircle size={14} /> WhatsApp Coordination Desk
              </a>
              <button onClick={() => navigate('/contact')} className="btn-outline-light">
                Request Itemized Quote
              </button>
            </div>
          </div>

          <div className="card-obsidian flex flex-col justify-between p-6 text-white sm:p-10 lg:col-span-5">
            <div>
              <span className="eyebrow">Corporate Entity</span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                NL Curantis International Pvt Ltd
              </h3>
              <p className="mt-2 text-sm text-silver">
                Operating brand: REACT Air Ambulance (Rapid Emergency Aerocare Team), Hyderabad, Telangana, India.
              </p>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-6 font-mono text-xs text-silver">
                <div>24/7 Operations Line: <span className="text-white">{PHONE_DISPLAY}</span></div>
                <div>Billing &amp; Ops Email: <span className="text-white">{EMAIL}</span></div>
                <div>Insurance &amp; TPA: Itemized GST tax invoices &amp; flight logs issued for reimbursement claims.</div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2 rounded-xl border border-white/15 bg-obsidian p-4 text-xs text-silver">
              <Lock size={15} className="shrink-0 text-crimson" />
              Always confirm bank or payment link details directly over {PHONE_DISPLAY} before initiating funds.
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
