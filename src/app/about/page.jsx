import { AboutSection } from '../../components/sections/AboutSection'
import { ServicesSection } from '../../components/sections/ServicesSection'
import { ProcessSection } from '../../components/sections/ProcessSection'

export const metadata = {
  title: 'About — Maxrein Software Solutions',
  description: 'Learn about Maxrein Software Solutions, our services, and our delivery process.',
}

export default function AboutPage() {
  return (
    <div className="pt-16">
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
    </div>
  )
}
