import PageBanner from './PageBanner'
import Services from '../components/Services'
import Timeline from '../components/Timeline'
import Contact from '../components/Contact'

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="3 Core Clinical Pathways · International & Domestic"
        title="Air Ambulance & Critical Care Services"
        subtitle="Air Ambulance, Specialized Care, and Emergency Response — prioritizing international medical transfers alongside rapid India-wide coverage."
        routeLabel="SERVICES"
      />
      <Services compact />
      <Timeline />
      <Contact />
    </>
  )
}
