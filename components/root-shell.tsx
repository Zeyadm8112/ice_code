import type { ReactNode } from "react"
import Script from "next/script"
import { Analytics } from "@vercel/analytics/next"
import { ClientLayout } from "@/components/client-layout"
import { Toaster } from "@/components/ui/sonner"
import { audiowide, inter, jetbrainsMono, notoSansArabic } from "@/lib/fonts"
import { PM_API, PM_ORG } from "@/lib/site"
import "@/app/globals.css"

/** The <html> element of both languages (each language has its own root layout). */
export function RootShell({ lang, children }: { lang: "en" | "ar"; children: ReactNode }) {
  // The Arabic font is only needed (and only preloaded) on Arabic pages.
  const fonts = [inter.variable, audiowide.variable, jetbrainsMono.variable, lang === "ar" ? notoSansArabic.variable : ""].join(" ")
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="bg-background" suppressHydrationWarning>
      <body className={`${fonts} font-sans antialiased`}>
        <ClientLayout initialLanguage={lang}>{children}</ClientLayout>
        <Toaster />
        <Script src={`${PM_API}/public/v1/${PM_ORG}/track.js`} strategy="afterInteractive" data-notice="" />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
