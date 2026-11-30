import PageBanner from './PageBanner'
import XRayCabinCutaway from '../components/XRayCabinCutaway'
import Equipment from '../components/Equipment'
import Contact from '../components/Contact'

export default function EquipmentPage() {
  return (
    <>
      <PageBanner
        eyebrow="Flying ICU Standard · 47+ Devices"
        title="Advanced Pre-Hospital Medical Equipment"
        subtitle="Inspect our interactive X-Ray Flying ICU cabin cutaway and full catalogue of DGCA-compatible ventilators, ECMO circuits, monitors, defibrillators, and infusion pumps."
        routeLabel="ICU EQUIPMENT"
      />
      <XRayCabinCutaway />
      <Equipment />
      <Contact />
    </>
  )
}
