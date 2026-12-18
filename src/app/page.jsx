import dynamic from 'next/dynamic'
import { Hero } from '../components/sections/Hero'

const AboutSection = dynamic(() =>
  import('../components/sections/AboutSection').then((m) => m.AboutSection)
)

const ClientsSection = dynamic(() =>
  import('../components/sections/ClientsSection').then((m) => m.ClientsSection)
)
const ServicesSection = dynamic(() =>
  import('../components/sections/ServicesSection').then((m) => m.ServicesSection)
)
const ProductsSection = dynamic(() =>
  import('../components/sections/ProductsSection').then((m) => m.ProductsSection)
)
const WorksSection = dynamic(() =>
  import('../components/sections/WorksSection').then((m) => m.WorksSection)
)
const ProcessSection = dynamic(() =>
  import('../components/sections/ProcessSection').then((m) => m.ProcessSection)
)
const TechStackStrip = dynamic(() =>
  import('../components/sections/TechStackStrip').then((m) => m.TechStackStrip)
)
const FaqSection = dynamic(() =>
  import('../components/sections/FaqSection').then((m) => m.FaqSection)
)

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
