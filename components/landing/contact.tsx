"use client"

import { useEffect, useRef, useState } from "react"
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

interface ContactData {
  email: string
  phone: string
  en_location: string
  ar_location: string
  en_hours: string
  ar_hours: string
}

const PM_API = (process.env.NEXT_PUBLIC_PM_API || "https://icemanagmentpo.runasp.net").replace(/\/$/, "")
const PM_ORG = process.env.NEXT_PUBLIC_PM_ORG || "ice-code"

export function Contact({ data, whatsAppNumber, whatsAppMessage }: { data: ContactData; whatsAppNumber?: string | null; whatsAppMessage?: string | null }) {
  const [isVisible, setIsVisible] = useState(false)
  const [formState, setFormState] = useState({ name: "", email: "", service: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState("")
  const [trap, setTrap] = useState("")
  const sectionRef = useRef<HTMLDivElement>(null)
  const { t, isRTL, language } = useLanguage()

  const contactInfo = [
    { icon: Mail, labelKey: "contact.info.email", value: data.email },
    { icon: Phone, labelKey: "contact.info.phone", value: data.phone },
    { icon: MapPin, labelKey: "contact.info.location", value: language === "ar" ? data.ar_location : data.en_location },
    { icon: Clock, labelKey: "contact.info.hours", value: language === "ar" ? data.ar_hours : data.en_hours },
  ]

  const demoOption = language === "ar" ? "عرض توضيحي لمنتج" : "Product Demo"

  const services = [
    demoOption,
    t("services.web.title"),
    t("services.mobile.title"),
    t("services.ai.title"),
    t("services.uiux.title"),
    t("services.cloud.title"),
    t("services.branding.title"),
  ]

  useEffect(() => {
    const onRequestDemo = (event: Event) => {
      const productName = (event as CustomEvent<{ productName?: string }>).detail?.productName
      if (!productName) return
      const prefilledMessage =
        language === "ar"
          ? `مرحباً فريق ICE CODE، أرغب في طلب عرض توضيحي لمنتج ${productName}.`
          : `Hi ICE CODE team, I would like to request a live demo of ${productName}.`
      setIsSubmitted(false)
      setFormState((prev) => ({
        ...prev,
        service: demoOption,
        message: prefilledMessage,
      }))
      setTimeout(() => {
        document.getElementById("name")?.focus({ preventScroll: true })
      }, 450)
    }
    window.addEventListener("icecode:request-demo", onRequestDemo)
    return () => window.removeEventListener("icecode:request-demo", onRequestDemo)
  }, [language, demoOption])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")
    try {
      if (!PM_API) throw new Error("not configured")
      const res = await fetch(`${PM_API}/public/v1/${PM_ORG}/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: `${formState.service ? `[${formState.service}] ` : ""}${formState.message}`,
          project: formState.service || null,
          website: trap,
          locale: language,
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setIsSubmitted(true)
      setFormState({ name: "", email: "", service: "", message: "" })
      ;(window as any).pmTrack?.event("FormSubmit", "contact")
      setTimeout(() => setIsSubmitted(false), 5000)
    } catch {
      setError(language === "ar" ? "تعذر الإرسال، حاول مرة أخرى." : "Could not send your message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const waDigits = (whatsAppNumber || "").replace(/\D/g, "")
  const waHref = waDigits ? `https://wa.me/${waDigits}${whatsAppMessage ? `?text=${encodeURIComponent(whatsAppMessage)}` : ""}` : ""

  return (
    <section id="contact" ref={sectionRef} className="py-24 bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12">
          <div
            className={`lg:col-span-2 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : `opacity-0 ${isRTL ? "translate-x-8" : "-translate-x-8"}`
            } ${isRTL ? "lg:order-2" : "lg:order-1"}`}
          >
            <span className={`inline-block bg-[#1877F2]/10 border border-[#1877F2]/20 text-[#1877F2] text-xs font-bold uppercase px-4 py-2 rounded-full mb-4 ${isRTL ? "tracking-normal" : "tracking-widest"}`}>
              {t("contact.badge")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#07223F] mb-4">{t("contact.title")}</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">{t("contact.description")}</p>

            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <div
                  key={item.labelKey}
                  className={`flex items-center gap-4 p-4 rounded-xl border border-border hover:border-[#1877F2]/30 hover:bg-[#F5F9FF] transition-all ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${index * 0.1 + 0.3}s` }}
                >
                  <div className="w-12 h-12 bg-[#1877F2]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-[#1877F2]" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{t(item.labelKey)}</p>
                    <p className="font-semibold text-[#07223F]" dir={item.labelKey === "contact.info.email" ? "ltr" : undefined}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`lg:col-span-3 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : `opacity-0 ${isRTL ? "-translate-x-8" : "translate-x-8"}`
            } ${isRTL ? "lg:order-1" : "lg:order-2"}`}
            style={{ transitionDelay: "0.2s" }}
          >
            <div className="bg-[#F5F9FF] border border-border rounded-2xl p-8">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#07223F] mb-2">
                    {language === "ar" ? "تم إرسال الرسالة!" : "Message Sent!"}
                  </h3>
                  <p className="text-muted-foreground">
                    {language === "ar" ? "سنتواصل معك خلال 24 ساعة." : "We'll get back to you within 24 hours."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input type="text" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                        {t("contact.form.name")}
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder={language === "ar" ? "أحمد محمد" : "John Doe"}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-border bg-white text-[#07223F] placeholder:text-muted-foreground focus:border-[#1877F2] focus:ring-2 focus:ring-[#1877F2]/20 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                        {t("contact.form.email")}
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@company.com"
                        required
                        dir="ltr"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-white text-[#07223F] placeholder:text-muted-foreground focus:border-[#1877F2] focus:ring-2 focus:ring-[#1877F2]/20 outline-none transition-all text-left"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="service" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                      {language === "ar" ? "الخدمة المطلوبة" : "Service Needed"}
                    </label>
                    <select
                      id="service"
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-white text-[#07223F] focus:border-[#1877F2] focus:ring-2 focus:ring-[#1877F2]/20 outline-none transition-all"
                    >
                      <option value="">{language === "ar" ? "اختر خدمة..." : "Select a service..."}</option>
                      {services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                      {t("contact.form.message")}
                    </label>
                    <textarea
                      id="message"
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder={t("contact.form.messagePlaceholder")}
                      rows={5}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-white text-[#07223F] placeholder:text-muted-foreground focus:border-[#1877F2] focus:ring-2 focus:ring-[#1877F2]/20 outline-none transition-all resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#1877F2] hover:bg-[#1560C4] text-white font-semibold py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-[#1877F2]/25 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        {t("contact.form.submitting")}
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        {t("contact.form.submit")}
                        <Send className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
                      </span>
                    )}
                  </Button>
                  {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
                  {waHref && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-source="contact-whatsapp"
                      className="block w-full text-center border border-green-600 text-green-700 hover:bg-green-50 font-semibold py-3 rounded-xl transition-all"
                    >
                      {language === "ar" ? "أو تواصل عبر واتساب" : "Or chat on WhatsApp"}
                    </a>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
