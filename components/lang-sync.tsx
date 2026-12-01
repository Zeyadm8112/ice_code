"use client"

import { useEffect } from "react"
import { useLanguage } from "@/lib/language-context"

/** Makes the navbar/footer language follow the language of the article page (set by ?lang=). */
export function LangSync({ lang }: { lang: "en" | "ar" }) {
  const { language, setLanguage } = useLanguage()
  useEffect(() => {
    if (language !== lang) setLanguage(lang)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang])
  return null
}
