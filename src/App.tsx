import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useLenis } from './hooks/useLenis'
import { RouteScrollManager } from './hooks/useRouter'
import Preloader from './components/Preloader'
import LuxuryCursor from './components/LuxuryCursor'
import LuxuryNav from './components/LuxuryNav'
import WindowPortalHero from './components/WindowPortalHero'
import FlyThroughPortal from './components/FlyThroughPortal'
import Services from './components/Services'
import XRayCabinCutaway from './components/XRayCabinCutaway'
import TopDownJetShowcase from './components/TopDownJetShowcase'
import About from './components/About'
import Doctors from './components/Doctors'
import TestimonialsAndReviews from './components/TestimonialsAndReviews'
import Timeline from './components/Timeline'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AboutPage from './pages/AboutPage'
import DoctorsPage from './pages/DoctorsPage'
import ServicesPage from './pages/ServicesPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import LocationDetailPage from './pages/LocationDetailPage'
import EquipmentPage from './pages/EquipmentPage'
import FleetPage from './pages/FleetPage'
import PayOnlinePage from './pages/PayOnlinePage'
import ContactPage from './pages/ContactPage'

const RealisticGlobe3D = lazy(() => import('./components/RealisticGlobe3D'))

function HomePage() {
  return (
    <>
      {/* Chapter 1: Aircraft Window Fly-Through Portal */}
      <WindowPortalHero />

      {/* Chapter 2: Fly-Through Portal into Services (3 Core Categories) */}
      <FlyThroughPortal
        word="CRITICAL CARE"
        eyebrow="SECTOR 02 // FLYING ICU SERVICES"
        fromTheme="light"
        toTheme="light"
        nextTitle="International & Domestic Critical Care Pathways"
      />
      <Services />

      {/* Chapter 3: Doctor-Led Command & Clinical Leadership Ahead of Aviation Specs */}
      <Doctors />
      <About />

      {/* Chapter 4: See Through It — Obsidian X-Ray Flying ICU Equipment */}
      <XRayCabinCutaway />

      {/* Chapter 5: Airborne Critical Care Capabilities & International Corridor Passes */}
      <TopDownJetShowcase />

      {/* Chapter 6: Photorealistic 3D Earth Global Reach */}
      <Suspense fallback={<div className="h-[520px] bg-obsidian" />}>
        <RealisticGlobe3D />
      </Suspense>

      {/* Chapter 7: Patient Outcomes Gallery, Family Testimonials & Google Reviews */}
      <TestimonialsAndReviews />

      {/* Chapter 8: 3D Trajectory Timeline, FAQs & Emergency Dispatch */}
      <Timeline />
      <FAQ />
      <Contact />
    </>
  )
}

function AppShell() {
  useLenis()
  const location = useLocation()

  return (
    <>
      <RouteScrollManager />
      <Preloader />
      <LuxuryCursor />
      <LuxuryNav />

      <main>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/locations/:slug" element={<LocationDetailPage />} />
          <Route path="/equipment" element={<EquipmentPage />} />
          <Route path="/fleet" element={<FleetPage />} />
          <Route path="/pay-online" element={<PayOnlinePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppShell />
    </BrowserRouter>
  )
}
