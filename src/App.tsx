import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import MoreFeatures from './components/MoreFeatures'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import CTAFooter from './components/CTAFooter'
import AboutModal from './components/AboutModal'

export default function App() {
  const [aboutOpen, setAboutOpen] = useState(false)

  return (
    <div style={{ backgroundColor: 'hsl(221, 39%, 11%)', minHeight: '100vh' }}>
      <div style={{ position: 'relative', zIndex: 10 }}>
        <Navbar onAboutClick={() => setAboutOpen(true)} />
        <Hero />
        <div style={{ backgroundColor: 'hsl(221, 39%, 11%)' }}>
          <HowItWorks />
          <Features />
          <MoreFeatures />
          <Stats />
          <Testimonials />
          <Pricing />
          <FAQ />
          <CTAFooter onAboutClick={() => setAboutOpen(true)} />
        </div>
      </div>

      {/* About Us Modal */}
      <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  )
}
