import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Lock, Mail, MessageCircle, PhoneCall } from 'lucide-react'
import { CONTACT as C, EMAIL, LEADERS_QUOTE, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from '../data/content'
import { DepthReveal } from './ui'

type Status = 'idle' | 'sending' | 'sent' | 'error'
const empty = {
  name: '',
  phone: '',
  email: '',
  type: '',
  location: '',
  destination: '',
  urgency: '',
  message: '',
  website: '',
}

export default function Contact() {
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverMsg, setServerMsg] = useState('')

  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) =>
    setF((p) => ({ ...p, [k]: e.target.value }))

  const validate = () => {
    const e: Record<string, string> = {}
    if (f.name.trim().length < 2) e.name = 'Please enter your full name.'
    if (!/^[+\d][\d\s()-]{6,}$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone number.'
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
    if (!f.type) e.type = 'Please choose an enquiry type.'
    return e
  }

  const submit = async (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    setStatus('sending')
    try {
      const res = await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(f),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data.error || 'Request failed')
      setStatus('sent')
      setF(empty)
    } catch (err) {
      setServerMsg(err instanceof Error ? err.message : 'Something went wrong.')
      setStatus('error')
    }
  }

  const input =
    'mt-1.5 w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3 text-sm text-white outline-none placeholder:text-silver/50 focus:border-crimson transition'
  const Err = ({ k }: { k: string }) =>
    errors[k] ? <p className="mt-1 font-mono text-[11px] text-crimson">{errors[k]}</p> : null

  return (
    <section id="contact" className="relative z-10 border-t border-ink/10 bg-stone text-ink">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
        {/* Left Warm Alabaster/Stone Dispatch Briefing */}
        <div className="flex flex-col justify-between px-4 py-20 sm:px-6 lg:col-span-5 lg:py-24 lg:pr-12">
          <DepthReveal>
            <p className="eyebrow mb-3">{C.eyebrow}</p>
            <h2 className="h2 text-ink">{C.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-warmgrey">{C.text}</p>

            <div className="mt-8 space-y-3">
              <a
                href={PHONE_TEL}
                className="card-light flex items-center gap-4 p-4 transition hover:border-crimson"
              >
                <span className="pulse-crimson flex h-11 w-11 items-center justify-center rounded-xl bg-crimson text-white">
                  <PhoneCall size={18} />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-warmgrey">
                    24/7 Emergency Line
                  </div>
                  <div className="font-mono text-lg font-bold text-ink">{PHONE_DISPLAY}</div>
                </div>
              </a>

              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="card-light flex items-center gap-4 p-4 transition hover:border-emerald-600"
              >
                <span className="whatsapp-attention flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <MessageCircle size={18} />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-warmgrey">
                    WhatsApp Command
                  </div>
                  <div className="font-mono text-lg font-bold text-ink">{PHONE_DISPLAY}</div>
                </div>
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="card-light flex items-center gap-4 p-4 transition hover:border-ink"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 bg-alabaster text-ink">
                  <Mail size={18} />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-warmgrey">
                    Operations Email
                  </div>
                  <div className="font-mono text-base font-bold text-ink">{EMAIL}</div>
                </div>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {C.badges.map((b) => (
                <span key={b} className="tag-light bg-white">
                  {b}
                </span>
              ))}
            </div>
          </DepthReveal>

          <DepthReveal delay={0.1} className="mt-12 space-y-4">
            <div className="rounded-r-2xl border-l-4 border-crimson bg-white p-5 shadow-sm">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-crimson">
                {C.cta.eyebrow}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink">{C.cta.title}</h3>
              <a
                href={PHONE_TEL}
                className="mt-2 block font-mono text-2xl font-bold text-crimson hover:underline sm:text-3xl"
              >
                {PHONE_DISPLAY}
              </a>
              <p className="mt-2 text-xs leading-relaxed text-warmgrey">{C.cta.text}</p>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-alabaster p-5">
              <p className="font-display text-sm font-bold italic text-ink">{LEADERS_QUOTE}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-warmgrey">
                REACT Medical Directorate · Hyderabad &amp; Global Ops
              </p>
            </div>
          </DepthReveal>
        </div>

        {/* Right Pure Obsidian Dispatch Form */}
        <div className="bg-obsidian px-4 py-20 text-white sm:px-8 lg:col-span-7 lg:px-12 lg:py-24">
          <DepthReveal delay={0.08}>
            {status === 'sent' ? (
              <div
                className="flex min-h-[520px] flex-col items-center justify-center rounded-2xl border border-white/15 bg-obsidian-elevated p-8 text-center"
                role="status"
              >
                <CheckCircle2 size={54} className="text-crimson" />
                <h3 className="mt-4 font-display text-3xl font-bold text-white">Enquiry received</h3>
                <p className="mt-2 max-w-md text-sm text-silver">
                  Thank you. Our medical coordination team will contact you shortly. If this is urgent, call{' '}
                  {PHONE_DISPLAY} now.
                </p>
                <button onClick={() => setStatus('idle')} className="btn-outline-dark mt-6">
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={submit}
                noValidate
                className="rounded-2xl border border-white/15 bg-obsidian-elevated p-6 shadow-xl sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
                  <div>
                    <p className="eyebrow">DISPATCH CONSOLE</p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                      {C.formTitle}
                    </h3>
                  </div>
                  <span className="rounded-full border border-crimson/40 bg-crimson/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-crimson">
                    LIVE INTAKE
                  </span>
                </div>
                <p className="mt-3 text-sm text-silver">{C.formSub}</p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="font-mono text-xs uppercase tracking-wider text-silver">
                    Full Name
                    <input className={input} value={f.name} onChange={set('name')} autoComplete="name" />
                    <Err k="name" />
                  </label>
                  <label className="font-mono text-xs uppercase tracking-wider text-silver">
                    Phone Number
                    <input
                      className={input}
                      value={f.phone}
                      onChange={set('phone')}
                      autoComplete="tel"
                      inputMode="tel"
                    />
                    <Err k="phone" />
                  </label>
                  <label className="font-mono text-xs uppercase tracking-wider text-silver sm:col-span-2">
                    Email Address
                    <input
                      className={input}
                      type="email"
                      value={f.email}
                      onChange={set('email')}
                      autoComplete="email"
                    />
                    <Err k="email" />
                  </label>
                  <label className="font-mono text-xs uppercase tracking-wider text-silver sm:col-span-2">
                    Type of Enquiry
                    <select className={input} value={f.type} onChange={set('type')}>
                      <option value="">Select an option</option>
                      {C.enquiryTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <Err k="type" />
                  </label>
                  <label className="font-mono text-xs uppercase tracking-wider text-silver">
                    Patient Location (optional)
                    <input className={input} value={f.location} onChange={set('location')} />
                  </label>
                  <label className="font-mono text-xs uppercase tracking-wider text-silver">
                    Destination (optional)
                    <input className={input} value={f.destination} onChange={set('destination')} />
                  </label>
                  <label className="font-mono text-xs uppercase tracking-wider text-silver sm:col-span-2">
                    Urgency (optional)
                    <select className={input} value={f.urgency} onChange={set('urgency')}>
                      <option value="">Select</option>
                      <option>Immediate (within hours)</option>
                      <option>Within 24–72 hours</option>
                      <option>Planned / flexible</option>
                    </select>
                  </label>
                  <label className="font-mono text-xs uppercase tracking-wider text-silver sm:col-span-2">
                    Your Message
                    <textarea className={input} rows={4} value={f.message} onChange={set('message')} />
                  </label>
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={f.website}
                    onChange={set('website')}
                    className="hidden"
                    aria-hidden
                  />
                </div>

                {status === 'error' && (
                  <p className="mt-4 rounded-xl border border-crimson bg-crimson/15 p-3 text-sm text-white" role="alert">
                    {serverMsg} Please call {PHONE_DISPLAY} or use WhatsApp.
                  </p>
                )}

                <button disabled={status === 'sending'} className="btn-crimson mt-6 w-full disabled:opacity-60">
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={15} className="animate-spin" /> Sending…
                    </>
                  ) : (
                    'Send Dispatch Enquiry →'
                  )}
                </button>

                <p className="mt-4 flex items-center gap-2 text-xs text-silver">
                  <Lock size={13} className="shrink-0 text-crimson" /> {C.privacy}
                </p>
                <p className="mt-3 rounded-xl border border-crimson/40 bg-crimson/10 p-3 text-xs leading-relaxed text-white/90">
                  {C.warning}
                </p>
              </form>
            )}
          </DepthReveal>
        </div>
      </div>
    </section>
  )
}
