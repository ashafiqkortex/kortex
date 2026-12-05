import { permanentRedirect } from "next/navigation";

// /v2 was the design preview; it now lives at /v1 (merged 2 Dec 2026).
export default function V2Moved() {
  permanentRedirect("/v1");
}
