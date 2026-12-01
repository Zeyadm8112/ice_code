import type { ReactNode } from "react"
import { RootShell } from "@/components/root-shell"

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>
}
