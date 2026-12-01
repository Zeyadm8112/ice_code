import { revalidatePath, revalidateTag } from "next/cache"
import { timingSafeEqual } from "crypto"
import { CONTENT_TAG } from "@/lib/data"

// Called by the Project Manager after content is saved. Header: x-revalidate-secret (env PM_REVALIDATE_SECRET).
export async function POST(req: Request) {
  const secret = process.env.PM_REVALIDATE_SECRET
  const given = req.headers.get("x-revalidate-secret") || ""
  const a = Buffer.from(given)
  const b = Buffer.from(secret || "")
  if (!secret || a.length !== b.length || !timingSafeEqual(a, b)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }
  revalidateTag(CONTENT_TAG, "max")
  revalidatePath("/", "layout")
  return Response.json({ revalidated: true })
}
