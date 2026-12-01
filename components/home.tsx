import { getData } from "@/lib/data"
import { homeJsonLd } from "@/lib/seo"
import type { Lang } from "@/lib/site"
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
import { getSiteSettings } from "@/lib/data"

export async function Home({ lang }: { lang: Lang }) {
  const [heroData, statsData, servicesData, productsData, portfolioData, processData, techStackData, testimonialsData, contactData, socialData, settings] =
    await Promise.all([
      getData<any>("hero"), getData<any>("stats"), getData<any>("services"), getData<any>("products"), getData<any>("portfolio"),
      getData<any>("process"), getData<any>("tech-stack"), getData<any>("testimonials"), getData<any>("contact"), getData<any>("social"),
      getSiteSettings(),
    ])

  return (
    <>
      {homeJsonLd(lang).map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j).replace(/</g, "\\u003c") }} />
      ))}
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
