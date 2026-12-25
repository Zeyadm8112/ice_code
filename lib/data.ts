import { readFileSync } from "fs"
import { join } from "path"

/**
 * Site content now lives in the Project Manager (one record per section, same JSON shape as data/*.json).
 * The local data/*.json files stay as a fallback so the site keeps working if the API is unreachable.
 */
const API = (process.env.NEXT_PUBLIC_PM_API || "https://icemanagmentpo.runasp.net").replace(/\/$/, "")
const ORG = process.env.NEXT_PUBLIC_PM_ORG || "ice-code"
const dataDir = join(process.cwd(), "data")

export const CONTENT_TAG = "content"

export function getLocalData<T>(section: string): T {
  return JSON.parse(readFileSync(join(dataDir, `${section}.json`), "utf-8")) as T
}

/** Content for one section: Project Manager first (cached, revalidated on publish), local file as fallback.
 *  Products uses the local data/products.json as the source of truth so curated screenshots & galleries stay in sync. */
export async function getData<T>(section: string): Promise<T> {
  if (section === "products") {
    return getLocalData<T>(section)
  }
  if (API) {
    try {
      const res = await fetch(`${API}/public/v1/${ORG}/content/${encodeURIComponent(section)}`, {
        next: { revalidate: 300, tags: [CONTENT_TAG] },
      })
      if (res.ok) return (await res.json()) as T
    } catch {
      // fall through to the local copy
    }
  }
  return getLocalData<T>(section)
}

export interface SiteSettings {
  whatsAppNumber?: string | null
  whatsAppMessage?: string | null
  trackingEnabled: boolean
  showNotice: boolean
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const fallback: SiteSettings = { trackingEnabled: true, showNotice: true }
  if (!API) return fallback
  try {
    const res = await fetch(`${API}/public/v1/${ORG}/site-settings`, { next: { revalidate: 300, tags: [CONTENT_TAG] } })
    return res.ok ? ((await res.json()) as SiteSettings) : fallback
  } catch {
    return fallback
  }
}

export function generateId(): string {
  return crypto.randomUUID()
}
