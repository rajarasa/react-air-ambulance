import PageBanner from './PageBanner'
import About from '../components/About'
import { WHY } from '../data/content'
import { DepthReveal, SectionHead } from '../components/ui'
import Contact from '../components/Contact'

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About REACT & Clinical Accreditation"
        title="Connecting Lives Across Continents"
        subtitle="Physician-led aeromedical transport combining ICU-grade clinical capability, DGCA-compliant aviation standards, and seamless bed-to-bed coordination across India and worldwide."
        routeLabel="ABOUT & ACCREDITATION"
      />

      <About hidePageLink />

      <section className="relative z-10 bg-stone py-24 text-ink">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <SectionHead eyebrow={WHY.eyebrow} title={WHY.title} text={WHY.text} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {WHY.items.map(([t, d], i) => (
              <DepthReveal key={t} delay={(i % 4) * 0.05}>
                <div className="card-light flex h-full flex-col justify-between p-6 transition hover:border-crimson/50">
                  <div>
                    <div className="font-mono text-xs font-bold text-crimson">0{i + 1}</div>
                    <h3 className="mt-3 font-display text-lg font-bold text-ink">{t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-warmgrey">{d}</p>
                  </div>
                </div>
              </DepthReveal>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  )
}
