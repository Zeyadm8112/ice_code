"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import {
  Check,
  ArrowRight,
  ArrowLeft,
  LucideIcon,
  Layers,
  Truck,
  Bot,
  ShoppingCart,
  Stethoscope,
  Coffee,
  Pill,
  Sparkles,
  Bus,
  Monitor,
  Smartphone,
  Images,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { useLanguage } from "@/lib/language-context"

const iconMap: Record<string, LucideIcon> = {
  Layers,
  Truck,
  Bot,
  ShoppingCart,
  Stethoscope,
  Coffee,
  Pill,
  Sparkles,
  Bus,
}

export interface ProductScreenshot {
  src: string
  en_label: string
  ar_label: string
  device: "desktop" | "mobile"
}

export interface ProductItem {
  id: string
  slug?: string
  icon: string
  featured: boolean
  accent?: string
  platforms?: string[]
  en_name: string
  ar_name: string
  en_tagline?: string
  ar_tagline?: string
  en_badge: string
  ar_badge: string
  en_description: string
  ar_description: string
  en_features: string[]
  ar_features: string[]
  en_details?: string
  ar_details?: string
  cover_desktop?: string
  cover_mobile?: string
  screenshots?: ProductScreenshot[]
  video_url?: string
}

function youtubeEmbedUrl(url: string): string | null {
  if (!url) return null
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/)
  return match ? `https://www.youtube.com/embed/${match[1]}` : null
}

function requestProductDemo(productName: string) {
  if (typeof window === "undefined") return
  window.dispatchEvent(new CustomEvent("icecode:request-demo", { detail: { productName } }))
  const contactEl = document.getElementById("contact")
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: "smooth", block: "start" })
  } else {
    window.location.hash = "#contact"
  }
}

export function Products({ data }: { data: ProductItem[] }) {
  const [isVisible, setIsVisible] = useState(false)
  const [selected, setSelected] = useState<ProductItem | null>(null)
  const [deviceFilter, setDeviceFilter] = useState<"desktop" | "mobile">("desktop")
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const { t, language, isRTL } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.12 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const openModal = useCallback((product: ProductItem) => {
    const shots = product.screenshots ?? []
    const hasDesktop = shots.some((s) => s.device === "desktop")
    setDeviceFilter(hasDesktop ? "desktop" : "mobile")
    setActiveIndex(0)
    setSelected(product)
  }, [])

  const desktopShots = useMemo(
    () => (selected?.screenshots ?? []).filter((s) => s.device === "desktop"),
    [selected]
  )
  const mobileShots = useMemo(
    () => (selected?.screenshots ?? []).filter((s) => s.device === "mobile"),
    [selected]
  )
  const activeShots = useMemo(() => {
    if (deviceFilter === "mobile" && mobileShots.length > 0) return mobileShots
    if (desktopShots.length > 0) return desktopShots
    return selected?.screenshots ?? []
  }, [deviceFilter, desktopShots, mobileShots, selected])

  const currentShot = activeShots[activeIndex] ?? activeShots[0] ?? null

  const goPrev = useCallback(() => {
    if (activeShots.length <= 1) return
    setActiveIndex((prev) => (prev - 1 + activeShots.length) % activeShots.length)
  }, [activeShots.length])

  const goNext = useCallback(() => {
    if (activeShots.length <= 1) return
    setActiveIndex((prev) => (prev + 1) % activeShots.length)
  }, [activeShots.length])

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault()
        if (isRTL) goNext()
        else goPrev()
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        if (isRTL) goPrev()
        else goNext()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [selected, isRTL, goNext, goPrev])

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight
  const l = language

  const featured = data.find((p) => p.featured)
  const others = data.filter((p) => !p.featured)

  const handleRequestDemo = (product: ProductItem, e?: React.MouseEvent) => {
    e?.stopPropagation()
    const name = l === "ar" ? product.ar_name : product.en_name
    setSelected(null)
    requestProductDemo(name)
  }

  return (
    <section id="products" ref={sectionRef} className="py-24 bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <span
            className={`inline-block bg-[#1877F2]/10 border border-[#1877F2]/20 text-[#1877F2] text-xs font-bold uppercase px-4 py-2 rounded-full mb-4 ${
              isRTL ? "tracking-normal" : "tracking-widest"
            }`}
          >
            {t("products.badge")}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#07223F] mb-4">
            {t("products.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {t("products.description")}
          </p>
        </div>

        {/* Flagship Spotlight */}
        {featured && (
          <div
            onClick={() => openModal(featured)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                openModal(featured)
              }
            }}
            className={`group relative rounded-3xl bg-gradient-to-br from-[#07223F] via-[#0B3460] to-[#1560C4] text-white p-7 sm:p-10 lg:p-12 mb-8 overflow-hidden cursor-pointer border border-white/10 transition-all duration-700 hover:shadow-2xl hover:shadow-[#1877F2]/25 hover:-translate-y-1 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Subtle ambient glow & snow texture */}
            <div className="pointer-events-none absolute inset-0 opacity-15">
              <div className="absolute inset-0 snow-pattern" />
            </div>
            <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1877F2]/30 blur-3xl" />

            <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Info Column */}
              <div className={`lg:col-span-5 ${isRTL ? "lg:order-2" : "lg:order-1"}`}>
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  <span
                    className={`inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs font-bold uppercase px-3.5 py-1.5 rounded-full ${
                      isRTL ? "tracking-normal" : "tracking-wider"
                    }`}
                  >
                    {l === "ar" ? featured.ar_badge : featured.en_badge}
                  </span>
                  {featured.platforms?.map((plat) => (
                    <span
                      key={plat}
                      dir="ltr"
                      className="text-[11px] font-semibold bg-white/10 border border-white/15 text-white/90 px-2.5 py-1 rounded-full"
                    >
                      {plat}
                    </span>
                  ))}
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold mb-2">
                  {l === "ar" ? featured.ar_name : featured.en_name}
                </h3>
                {(l === "ar" ? featured.ar_tagline : featured.en_tagline) && (
                  <p className="text-[#8FC5FF] font-medium text-base mb-4">
                    {l === "ar" ? featured.ar_tagline : featured.en_tagline}
                  </p>
                )}
                <p className="text-white/80 text-base leading-relaxed mb-6">
                  {l === "ar" ? featured.ar_description : featured.en_description}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {(l === "ar" ? featured.ar_features : featured.en_features).slice(0, 4).map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm">
                      <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 text-[#8FC5FF]" />
                      </span>
                      <span className="text-white/90 leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    size="lg"
                    onClick={(e) => handleRequestDemo(featured, e)}
                    className="bg-white text-[#07223F] hover:bg-white/90 font-semibold px-6 rounded-xl shadow-lg shadow-black/20"
                  >
                    <span>{t("products.requestDemo")}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation()
                      openModal(featured)
                    }}
                    className="bg-white/10 hover:bg-white/20 text-white border-white/25 hover:border-white/40 font-semibold px-5 rounded-xl backdrop-blur-sm"
                  >
                    <Images className="w-4 h-4" />
                    <span>{t("products.viewScreenshots")}</span>
                    {featured.screenshots && featured.screenshots.length > 0 && (
                      <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
                        {featured.screenshots.length}
                      </span>
                    )}
                  </Button>
                </div>
              </div>

              {/* Device Mockup Column */}
              <div className={`lg:col-span-7 ${isRTL ? "lg:order-1" : "lg:order-2"}`}>
                <div className="relative pb-4 sm:pb-6">
                  {/* Browser Window Frame */}
                  <div className="rounded-2xl overflow-hidden border border-white/20 bg-[#0A192F] shadow-2xl shadow-black/40 transition-transform duration-500 group-hover:scale-[1.015]">
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#0D213B] border-b border-white/10" dir="ltr">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="text-[11px] text-white/50 font-mono">icepos.icecode.app</span>
                      <div className="flex items-center gap-1 text-[11px] text-white/60">
                        <Monitor className="w-3 h-3" />
                        {featured.cover_mobile && <Smartphone className="w-3 h-3" />}
                      </div>
                    </div>
                    <div className="relative aspect-[16/10] w-full bg-white">
                      {featured.cover_desktop && (
                        <Image
                          src={featured.cover_desktop}
                          alt={l === "ar" ? featured.ar_name : featured.en_name}
                          fill
                          priority
                          sizes="(min-width: 1024px) 58vw, 100vw"
                          className="object-cover object-top"
                        />
                      )}
                    </div>
                  </div>

                  {/* Floating Mobile Mockup */}
                  {featured.cover_mobile && (
                    <div
                      className={`hidden sm:block absolute -bottom-1 ${
                        isRTL ? "-left-3 lg:-left-5" : "-right-3 lg:-right-5"
                      } w-[132px] lg:w-[152px] rounded-[22px] p-1.5 bg-[#071526] border border-white/25 shadow-2xl shadow-black/50 transition-transform duration-500 group-hover:-translate-y-1.5`}
                    >
                      <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mb-1.5" />
                      <div className="relative aspect-[9/19] w-full rounded-[15px] overflow-hidden bg-white">
                        <Image
                          src={featured.cover_mobile}
                          alt={`${l === "ar" ? featured.ar_name : featured.en_name} Mobile`}
                          fill
                          sizes="160px"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2×2 Visual Product Grid */}
        <div className="grid md:grid-cols-2 gap-7">
          {others.map((product, index) => {
            const Icon = iconMap[product.icon] || Layers
            const name = l === "ar" ? product.ar_name : product.en_name
            const tagline = l === "ar" ? product.ar_tagline : product.en_tagline
            const badge = l === "ar" ? product.ar_badge : product.en_badge
            const description = l === "ar" ? product.ar_description : product.en_description
            const features = l === "ar" ? product.ar_features : product.en_features
            const screenCount = product.screenshots?.length ?? 0

            return (
              <div
                key={product.id}
                onClick={() => openModal(product)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    openModal(product)
                  }
                }}
                className={`group bg-white border border-border rounded-3xl overflow-hidden flex flex-col transition-all duration-500 hover:border-[#1877F2]/35 hover:shadow-2xl hover:shadow-[#1877F2]/10 hover:-translate-y-1.5 cursor-pointer ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 1) * 0.1}s` }}
              >
                {/* Screenshot Stage */}
                <div className="relative aspect-[16/10] bg-gradient-to-br from-[#F4F8FF] via-[#EBF3FF] to-[#E0ECFF] px-4 pt-4 pb-0 overflow-hidden border-b border-border/60">
                  {/* Top floating pills */}
                  <div
                    className={`absolute top-3 z-10 flex items-center justify-between inset-x-3 pointer-events-none`}
                  >
                    <div className="flex flex-wrap gap-1.5" dir="ltr">
                      {product.platforms?.map((plat) => (
                        <span
                          key={plat}
                          className="bg-[#07223F]/80 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm"
                        >
                          {plat}
                        </span>
                      ))}
                    </div>
                    {screenCount > 1 && (
                      <span className="inline-flex items-center gap-1 bg-white/95 backdrop-blur-md text-[#07223F] border border-border/80 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
                        <Images className="w-3 h-3 text-[#1877F2]" />
                        {screenCount} {t("products.screensCount")}
                      </span>
                    )}
                  </div>

                  {/* Framed Screenshot */}
                  <div className="relative h-full w-full rounded-t-xl overflow-hidden border border-b-0 border-black/10 bg-white shadow-lg transition-transform duration-500 group-hover:scale-[1.03] origin-bottom">
                    {product.cover_desktop && (
                      <Image
                        src={product.cover_desktop}
                        alt={name}
                        fill
                        sizes="(min-width: 768px) 48vw, 100vw"
                        className="object-cover object-top"
                      />
                    )}
                  </div>

                  {/* Mini Floating Mobile Frame when available */}
                  {product.cover_mobile && (
                    <div
                      className={`hidden sm:block absolute bottom-2 ${
                        isRTL ? "left-4" : "right-4"
                      } w-[76px] rounded-[14px] p-1 bg-[#071526] border border-white/25 shadow-xl transition-transform duration-500 group-hover:-translate-y-1`}
                    >
                      <div className="relative aspect-[9/19] w-full rounded-[10px] overflow-hidden bg-white">
                        <Image
                          src={product.cover_mobile}
                          alt={`${name} Mobile`}
                          fill
                          sizes="80px"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span
                      className={`inline-block bg-[#1877F2]/10 border border-[#1877F2]/20 text-[#1877F2] text-xs font-bold uppercase px-3 py-1 rounded-full ${
                        isRTL ? "tracking-normal" : "tracking-wider"
                      }`}
                    >
                      {badge}
                    </span>
                    <div className="w-9 h-9 bg-[#F5F9FF] border border-border rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-[#1877F2]" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-[#07223F] mb-1 group-hover:text-[#1877F2] transition-colors">
                    {name}
                  </h3>
                  {tagline && (
                    <p className="text-sm font-medium text-[#4A6CA3] mb-3">{tagline}</p>
                  )}

                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 line-clamp-3">
                    {description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 text-[#1877F2] flex-shrink-0 mt-0.5" />
                        <span className="text-[#07223F]/85 leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Card Footer CTAs */}
                  <div className="mt-auto pt-5 border-t border-border/70 flex flex-wrap items-center gap-2.5">
                    <Button
                      onClick={(e) => handleRequestDemo(product, e)}
                      className="bg-[#1877F2] hover:bg-[#1560C4] text-white font-semibold rounded-xl px-5"
                    >
                      <span>{t("products.requestDemo")}</span>
                      <ArrowIcon className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        openModal(product)
                      }}
                      className="border-border text-[#07223F] hover:border-[#1877F2]/40 hover:bg-[#F5F9FF] hover:text-[#1877F2] rounded-xl font-medium"
                    >
                      <Images className="w-4 h-4" />
                      <span>{t("products.viewScreenshots")}</span>
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Rich Centered Product Detail & Gallery Modal */}
      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="sm:max-w-5xl w-[calc(100%-1.5rem)] max-h-[92vh] p-0 overflow-y-auto rounded-3xl border-border bg-white gap-0 block"
        >
          {selected && (
            <div dir={isRTL ? "rtl" : "ltr"} className="flex flex-col">
              {/* Top Interactive Gallery Stage */}
              <div className="relative bg-[#07223F] text-white px-5 pt-5 pb-5 sm:px-7 sm:pt-6">
                {/* Stage Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {currentShot && (
                      <span className="text-sm font-semibold text-white truncate">
                        {l === "ar" ? currentShot.ar_label : currentShot.en_label}
                      </span>
                    )}
                    {activeShots.length > 1 && (
                      <span className="text-xs text-white/60 bg-white/10 px-2.5 py-0.5 rounded-full flex-shrink-0">
                        {activeIndex + 1} / {activeShots.length}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Desktop / Mobile Switcher */}
                    {desktopShots.length > 0 && mobileShots.length > 0 && (
                      <div className="inline-flex items-center bg-white/10 border border-white/15 rounded-xl p-1">
                        <button
                          type="button"
                          onClick={() => {
                            setDeviceFilter("desktop")
                            setActiveIndex(0)
                          }}
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                            deviceFilter === "desktop"
                              ? "bg-white text-[#07223F] shadow-sm"
                              : "text-white/75 hover:text-white"
                          }`}
                        >
                          <Monitor className="w-3.5 h-3.5" />
                          <span>{t("products.desktopView")}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDeviceFilter("mobile")
                            setActiveIndex(0)
                          }}
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                            deviceFilter === "mobile"
                              ? "bg-white text-[#07223F] shadow-sm"
                              : "text-white/75 hover:text-white"
                          }`}
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                          <span>{t("products.mobileView")}</span>
                        </button>
                      </div>
                    )}

                    {/* Close Button */}
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      aria-label="Close"
                      className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Main Screenshot Viewport */}
                {currentShot && (
                  <div className="relative flex items-center justify-center rounded-2xl bg-[#041427] border border-white/10 overflow-hidden min-h-[260px] sm:min-h-[380px] lg:min-h-[440px]">
                    {currentShot.device === "mobile" ? (
                      <div className="py-5 flex items-center justify-center">
                        <div className="w-[210px] sm:w-[235px] rounded-[28px] p-2 bg-[#0D1E33] border border-white/20 shadow-2xl">
                          <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-2" />
                          <div className="relative aspect-[9/19] w-full rounded-[20px] overflow-hidden bg-white">
                            <Image
                              src={currentShot.src}
                              alt={l === "ar" ? currentShot.ar_label : currentShot.en_label}
                              fill
                              sizes="260px"
                              className="object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="relative w-full aspect-[16/10] max-h-[480px]">
                        <Image
                          src={currentShot.src}
                          alt={l === "ar" ? currentShot.ar_label : currentShot.en_label}
                          fill
                          sizes="(min-width: 1024px) 960px, 100vw"
                          className="object-contain"
                        />
                      </div>
                    )}

                    {/* Prev / Next Navigation Arrows */}
                    {activeShots.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={isRTL ? goNext : goPrev}
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 border border-white/20 text-white flex items-center justify-center backdrop-blur-sm transition-all"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={isRTL ? goPrev : goNext}
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 border border-white/20 text-white flex items-center justify-center backdrop-blur-sm transition-all"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                )}

                {/* Thumbnail Strip */}
                {activeShots.length > 1 && (
                  <div className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-1">
                    {activeShots.map((shot, idx) => {
                      const isActive = idx === activeIndex
                      return (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`relative flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                            shot.device === "mobile" ? "w-14 h-20" : "w-28 h-16"
                          } ${
                            isActive
                              ? "border-[#1877F2] ring-2 ring-[#1877F2]/40 opacity-100"
                              : "border-white/15 opacity-60 hover:opacity-95"
                          }`}
                          title={l === "ar" ? shot.ar_label : shot.en_label}
                        >
                          <Image
                            src={shot.src}
                            alt={l === "ar" ? shot.ar_label : shot.en_label}
                            fill
                            sizes="120px"
                            className="object-cover object-top"
                          />
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Bottom Product Details Panel */}
              <div className={`p-6 sm:p-8 space-y-6 ${isRTL ? "text-right" : "text-left"}`}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-border">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block bg-[#1877F2]/10 border border-[#1877F2]/20 text-[#1877F2] text-xs font-bold uppercase px-3 py-1 rounded-full ${
                          isRTL ? "tracking-normal" : "tracking-wider"
                        }`}
                      >
                        {l === "ar" ? selected.ar_badge : selected.en_badge}
                      </span>
                      {selected.platforms?.map((plat) => (
                        <span
                          key={plat}
                          dir="ltr"
                          className="bg-[#F5F9FF] border border-border text-[#4A6CA3] text-xs font-semibold px-2.5 py-0.5 rounded-full"
                        >
                          {plat}
                        </span>
                      ))}
                    </div>
                    <DialogTitle className="text-2xl sm:text-3xl font-bold text-[#07223F]">
                      {l === "ar" ? selected.ar_name : selected.en_name}
                    </DialogTitle>
                    <DialogDescription className="text-sm sm:text-base text-[#4A6CA3] font-medium">
                      {l === "ar"
                        ? selected.ar_tagline || selected.ar_description
                        : selected.en_tagline || selected.en_description}
                    </DialogDescription>
                  </div>

                  <Button
                    size="lg"
                    onClick={() => handleRequestDemo(selected)}
                    className="bg-[#1877F2] hover:bg-[#1560C4] text-white font-semibold px-6 rounded-xl flex-shrink-0 shadow-md shadow-[#1877F2]/20"
                  >
                    <span>{t("products.requestDemo")}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid lg:grid-cols-5 gap-6">
                  {/* Overview & Details */}
                  <div className="lg:col-span-3 space-y-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {t("products.overview")}
                    </p>
                    <p className="text-[#07223F]/85 leading-relaxed text-base">
                      {l === "ar" ? selected.ar_description : selected.en_description}
                    </p>
                    {(l === "ar" ? selected.ar_details : selected.en_details) && (
                      <p className="text-muted-foreground leading-relaxed text-sm pt-2 border-t border-border/70">
                        {l === "ar" ? selected.ar_details : selected.en_details}
                      </p>
                    )}

                    {/* Optional YouTube embed */}
                    {selected.video_url && youtubeEmbedUrl(selected.video_url) && (
                      <div className="rounded-xl overflow-hidden aspect-video border border-border mt-4">
                        <iframe
                          src={youtubeEmbedUrl(selected.video_url)!}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          title={l === "ar" ? selected.ar_name : selected.en_name}
                        />
                      </div>
                    )}
                  </div>

                  {/* Key Capabilities */}
                  <div className="lg:col-span-2 bg-[#F5F9FF] border border-border rounded-2xl p-5 space-y-3.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1877F2]">
                      {t("products.keyCapabilities")}
                    </p>
                    <ul className="space-y-3">
                      {(l === "ar" ? selected.ar_features : selected.en_features).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <div className="w-5 h-5 bg-[#1877F2]/15 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-[#1877F2]" />
                          </div>
                          <span className="text-[#07223F]/85 text-sm leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
