import type { NextRequest } from "next/server"

/**
 * The public origin of this app (what the browser and Okta see), e.g. https://neo.example.com.
 *
 * Behind Docker or a reverse proxy, request.nextUrl.origin is the server's internal address
 * (http://0.0.0.0:3000), which Okta rejects and browsers cannot reach. NEXT_PUBLIC_APP_URL is the source of truth;
 * the request origin is only a fallback for plain local dev.
 */
export function appOrigin(request: NextRequest): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/+$/, "")
  return configured || request.nextUrl.origin
}
