import PageBanner from './PageBanner'
import TopDownJetShowcase from '../components/TopDownJetShowcase'
import XRayCabinCutaway from '../components/XRayCabinCutaway'
import Fleet from '../components/Fleet'
import Contact from '../components/Contact'

export default function FleetPage() {
  return (
    <>
      <PageBanner
        eyebrow="Flying ICU Cabin Configurations & Medical Systems"
        title="REACT Airborne Critical Care"
        subtitle="Five dedicated flying intensive care unit configurations — engineered around clinical acuity, medical crew ergonomics, and international medical repatriation."
        routeLabel="FLYING ICU CAPABILITIES"
      />
      <TopDownJetShowcase />
      <XRayCabinCutaway />
      <Fleet />
      <Contact />
    </>
  )
}
