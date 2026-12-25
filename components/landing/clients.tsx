"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

interface ClientItem {
  id: string
  logo: string
  en_name: string
  ar_name: string
  en_sector: string
  ar_sector: string
}

const clients: ClientItem[] = [
  {
    id: "a-plus-cafe",
    logo: "/images/clients/a-plus-cafe.jpg",
    en_name: "A+ Cafe",
    ar_name: "A+ Cafe",
    en_sector: "Specialty Cafe",
    ar_sector: "كافيه وقهوة مختصة",
  },
  {
    id: "almansour-coffee",
    logo: "/images/clients/almansour-coffee.jpg",
    en_name: "Almansour Coffee",
    ar_name: "بن المنصور",
    en_sector: "Coffee Roastery & Retail",
    ar_sector: "قهوة على أصولها",
  },
  {
    id: "kerolos-samir-autoparts",
    logo: "/images/clients/kerolos-samir-autoparts.jpg",
    en_name: "Kerolos Samir Autoparts",
    ar_name: "كيرلس سمير لاستيراد قطع غيار السيارات",
    en_sector: "Auto Parts Import",
    ar_sector: "استيراد قطع غيار السيارات",
  },
]

// Repeat 4x per half-track so the continuous rotation bar fills even ultrawide viewports smoothly
const repeatedClients = [...clients, ...clients, ...clients, ...clients]

export function Clients() {
  const { t, language, isRTL } = useLanguage()

  return (
    <section
      id="clients"
      className="py-20 bg-[#F5F9FF] border-y border-border/80 overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <span
          className={`inline-block bg-[#1877F2]/10 border border-[#1877F2]/20 text-[#1877F2] text-xs font-bold uppercase px-4 py-2 rounded-full mb-4 ${
            isRTL ? "tracking-normal" : "tracking-widest"
          }`}
        >
          {t("clients.badge")}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#07223F] mb-3">
          {t("clients.title")}
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
          {t("clients.description")}
        </p>
      </div>

      {/* Infinite Rotating Logo Bar */}
      <div className="relative w-full" dir="ltr">
        {/* Soft left & right edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#F5F9FF] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#F5F9FF] to-transparent z-10" />

        <div className="group flex overflow-hidden py-2">
          <div className="flex shrink-0 items-center gap-6 pr-6 animate-marquee group-hover:[animation-play-state:paused]">
            {repeatedClients.map((client, idx) => (
              <ClientCard key={`track-a-${client.id}-${idx}`} client={client} language={language} isRTL={isRTL} />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-6 pr-6 animate-marquee group-hover:[animation-play-state:paused]"
          >
            {repeatedClients.map((client, idx) => (
              <ClientCard key={`track-b-${client.id}-${idx}`} client={client} language={language} isRTL={isRTL} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ClientCard({
  client,
  language,
  isRTL,
}: {
  client: ClientItem
  language: "en" | "ar"
  isRTL: boolean
}) {
  const name = language === "ar" ? client.ar_name : client.en_name
  const sector = language === "ar" ? client.ar_sector : client.en_sector

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="flex items-center gap-4 bg-white border border-border rounded-2xl px-5 py-4 shadow-sm hover:shadow-lg hover:border-[#1877F2]/35 hover:-translate-y-0.5 transition-all duration-300 min-w-[280px] sm:min-w-[320px] max-w-[380px]"
    >
      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white border border-border/80 flex-shrink-0 shadow-xs">
        <Image
          src={client.logo}
          alt={name}
          fill
          sizes="64px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0">
        <p className="font-bold text-[#07223F] text-sm sm:text-base leading-snug line-clamp-2">
          {name}
        </p>
        <p className="text-xs text-[#4A6CA3] font-medium mt-0.5 truncate">
          {sector}
        </p>
      </div>
    </div>
  )
}
