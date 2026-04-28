import LandingNavbar from '../components/Landing/Navbar'
import HeroSection from '../components/Landing/HeroSection'
import FeaturesSection from '../components/Landing/FeaturesSection'
import AboutSection from '../components/Landing/AboutSection'
import HowItWorksSection from '../components/Landing/HowItWorksSection'
import TestimonialsSection from '../components/Landing/TestimonialsSection'
import CTASection from '../components/Landing/CTASection'
import Footer from '../components/Landing/Footer'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      <LandingNavbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <AboutSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
