import PageBanner from './PageBanner'
import Services from '../components/Services'
import Timeline from '../components/Timeline'
import Contact from '../components/Contact'

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Mission-Ready Medical Aviation"
        title="Air Ambulance & Critical Care Services"
        subtitle="Fourteen specialized aeromedical services — from dedicated flying ICUs and ECMO airlifts to commercial stretchers, neonatal retrieval, organ flights, and international medical repatriation."
        routeLabel="SERVICES"
      />
      <Services compact />
      <Timeline />
      <Contact />
    </>
  )
}
