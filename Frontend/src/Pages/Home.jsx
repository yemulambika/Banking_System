import Navbar from '../components/layout/Navbar'
import Hero from '../components/sections/Hero'
import Companies from '../components/sections/Companies'
import Analytics from '../components/sections/Analytics'
import Features from '../components/sections/Features'
import About from '../components/sections/About'
import Workflow from '../components/sections/Workflow'
import MobileApp from '../components/sections/MobileApp'
import Pricing from '../components/sections/Pricing'
import Testimonials from '../components/sections/Testimonials'
import FooterCTA from '../components/sections/FooterCTA'
import Footer from '../components/layout/Footer'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Companies />
      <Analytics />
      <Features />
      <About />
      <Workflow />
      <MobileApp />
      <Pricing />
      <Testimonials />
      <FooterCTA />
      <Footer />
    </>
  )
}

export default Home