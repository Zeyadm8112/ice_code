import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// The local /admin was retired: content is managed in the Project Manager.
export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL("/", request.url))
}

export const config = {
  matcher: ["/admin/:path*"],
}
