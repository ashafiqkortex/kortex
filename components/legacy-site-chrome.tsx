"use client";

import { usePathname } from "next/navigation";

// The root layout's header, footer and WhatsApp button belong to the older root
// pages. /v1 pages bring their own (app/v1/layout.tsx) and used to render these
// hidden by CSS, which still cost every /v1 page their markup, script and logo
// download. Not rendering them on /v1 removes that cost; the look is unchanged.
export function LegacySiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  if (pathname === "/v1" || pathname.startsWith("/v1/")) return null;
  return <>{children}</>;
}
