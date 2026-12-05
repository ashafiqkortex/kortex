import { notFound } from "next/navigation";

// Any /v1 address with no page lands here and shows app/v1/not-found.tsx inside the /v1 shell
// (header, footer, WhatsApp), with a 404 status (live-ready walk S2).
export default function Missing() {
  notFound();
}
