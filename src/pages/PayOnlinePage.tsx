import { Check, Lock, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react'
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from '../data/content'
import { useRouter } from '../hooks/useRouter'
import PageBanner from './PageBanner'

export default function PayOnlinePage() {
  const { navigate } = useRouter()

  return (
    <>
      <PageBanner
        eyebrow="Transparent Mission Billing"
        title="Pay Online & Mission Settlement"
        subtitle="Secure settlement for approved air ambulance quotes, commercial airline medical stretchers, and medical escort dispatches — with zero hidden charges."
        routeLabel="PAY ONLINE"
      />

      <section className="relative z-10 bg-stone py-20 text-ink lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="card-light p-6 sm:p-10 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-crimson">
              <ShieldCheck size={16} /> Verified Operations Settlement
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink">
              How Mission Payment &amp; Flight Activation Works
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-warmgrey sm:text-base">
              Every REACT Air Ambulance flight begins with a physician-reviewed clinical assessment and an itemized written quotation. No payment is ever requested before aircraft availability, medical crew configuration, and route permits are confirmed.
            </p>

            <ul className="mt-6 space-y-3 border-t border-ink/10 pt-6 text-sm text-ink">
              <li className="flex items-start gap-3">
                <Check size={16} className="mt-0.5 shrink-0 text-crimson" />
                <span><strong>Step 1 — Written Mission Quote:</strong> Receive itemized domestic or international air medical quotation from {EMAIL}.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check size={16} className="mt-0.5 shrink-0 text-crimson" />
                <span><strong>Step 2 — Direct Settlement Channel:</strong> Verified RTGS / NEFT / IMPS corporate wire, UPI, or international card link issued directly by our Hyderabad Command Desk.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check size={16} className="mt-0.5 shrink-0 text-crimson" />
                <span><strong>Step 3 — Immediate Tail Assignment:</strong> Flight dispatch, ATC slot clearance, and ground ambulance coordination trigger immediately upon confirmation.</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-ink/10 pt-6">
              <a href={PHONE_TEL} className="btn-crimson pulse-crimson">
                <PhoneCall size={14} /> Request Payment Link · {PHONE_DISPLAY}
              </a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-ink">
                <MessageCircle size={14} /> WhatsApp Billing Desk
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
