import { Hero } from '../components/sections/Hero'
import { AboutSection } from '../components/sections/AboutSection'
import { ClientsSection } from '../components/sections/ClientsSection'
import { ServicesSection } from '../components/sections/ServicesSection'
import { ProductsSection } from '../components/sections/ProductsSection'
import { WorksSection } from '../components/sections/WorksSection'
import { ProcessSection } from '../components/sections/ProcessSection'
import { TechStackStrip } from '../components/sections/TechStackStrip'
import { FaqSection } from '../components/sections/FaqSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ClientsSection />
      <ServicesSection />
      <ProductsSection />
      <WorksSection />
      <ProcessSection />
      <TechStackStrip />
      <FaqSection />
    </>
  )
}
