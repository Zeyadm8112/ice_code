import { Home } from "@/components/home"
import { homeMetadata } from "@/lib/seo"

export const metadata = homeMetadata("ar")

export default function Page() {
  return <Home lang="ar" />
}
