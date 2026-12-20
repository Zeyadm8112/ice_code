export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://icecodeco.com").replace(/\/$/, "")
export const PM_API = (process.env.NEXT_PUBLIC_PM_API || "https://icemanagmentpo.runasp.net").replace(/\/$/, "")
export const PM_ORG = process.env.NEXT_PUBLIC_PM_ORG || "ice-code"

export type Lang = "en" | "ar"
/** English lives at the root, Arabic under /ar. */
export const langPrefix = (lang: Lang) => (lang === "ar" ? "/ar" : "")
export const homePath = (lang: Lang) => (lang === "ar" ? "/ar" : "/")
export const articlesPath = (lang: Lang) => `${langPrefix(lang)}/articles`
export const articleUrlPath = (slug: string, lang: Lang) => `${articlesPath(lang)}/${encodeURIComponent(slug)}`

/** Google Analytics 4 measurement ID (Ice Code property). Override with NEXT_PUBLIC_GA_ID. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-J0L3MCQ0MV"
