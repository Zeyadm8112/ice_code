import { getData, getSiteSettings } from "@/lib/data"
import { Navbar } from "@/components/landing/navbar"
import { Hero } from "@/components/landing/hero"
import { Stats } from "@/components/landing/stats"
import { Services } from "@/components/landing/services"
import { Products } from "@/components/landing/products"
import { Portfolio } from "@/components/landing/portfolio"
import { Process } from "@/components/landing/process"
import { TechStack } from "@/components/landing/tech-stack"
import { Testimonials } from "@/components/landing/testimonials"
import { Contact } from "@/components/landing/contact"
import { Footer } from "@/components/landing/footer"

export default async function Home() {
  const heroData = await getData<any>("hero")
  const statsData = await getData<any>("stats")
  const servicesData = await getData<any>("services")
  const productsData = await getData<any>("products")
  const portfolioData = await getData<any>("portfolio")
  const processData = await getData<any>("process")
  const techStackData = await getData<any>("tech-stack")
  const testimonialsData = await getData<any>("testimonials")
  const contactData = await getData<any>("contact")
  const socialData = await getData<any>("social")
  const settings = await getSiteSettings()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'ICE CODE',
    url: 'https://icecodeco.com',
    email: 'contact@icecodeco.com',
    telephone: '+201120506082',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Suez',
      addressCountry: 'EG',
    },
    description: 'ICE CODE is a full-service software development agency delivering custom mobile apps, web platforms, AI solutions, and branding services.',
    knowsAbout: ['Web Development', 'Mobile App Development', 'UI/UX Design', 'AI & Machine Learning', 'Cloud Infrastructure', 'Branding'],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-background">
      <Navbar />
      <Hero data={heroData} />
      <Stats data={statsData} />
      <Services data={servicesData} />
      <Products data={productsData} />
      <Portfolio data={portfolioData} />
      <Process data={processData} />
      <TechStack data={techStackData} />
      <Testimonials data={testimonialsData} />
      <Contact data={contactData} whatsAppNumber={settings.whatsAppNumber} whatsAppMessage={settings.whatsAppMessage} />
      <Footer socialLinks={socialData} />
    </main>
    </>
  )
}
