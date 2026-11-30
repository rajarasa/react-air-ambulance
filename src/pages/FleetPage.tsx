import PageBanner from './PageBanner'
import TopDownJetShowcase from '../components/TopDownJetShowcase'
import XRayCabinCutaway from '../components/XRayCabinCutaway'
import Fleet from '../components/Fleet'
import Contact from '../components/Contact'

export default function FleetPage() {
  return (
    <>
      <PageBanner
        eyebrow="ICU-Configured Aircraft & Medical Systems"
        title="The REACT Air Ambulance Fleet"
        subtitle="Five dedicated fixed-wing turboprops and jets configured as flying intensive care units — ready for short-runway domestic evacuations and ultra-long-range intercontinental transfers."
        routeLabel="FLEET & EQUIPMENT"
      />
      <TopDownJetShowcase />
      <XRayCabinCutaway />
      <Fleet />
      <Contact />
    </>
  )
}
