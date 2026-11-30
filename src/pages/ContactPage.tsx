import PageBanner from './PageBanner'
import Contact from '../components/Contact'
import RealisticGlobe3D from '../components/RealisticGlobe3D'

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="24 / 7 / 365 Command Centre"
        title="Emergency Dispatch & Quote Request"
        subtitle="Direct access to our flight physicians and operations coordinators. Call our emergency line immediately for urgent evacuations, or submit mission details below."
        routeLabel="24/7 DISPATCH"
      />
      <Contact />
      <RealisticGlobe3D />
    </>
  )
}
