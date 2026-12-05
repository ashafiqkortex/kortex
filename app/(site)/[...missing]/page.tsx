import { notFound } from "next/navigation";

// Any root address with no page lands here and shows app/(site)/not-found.tsx, which points into the new site
// (header, footer, WhatsApp), with a 404 status (live-ready walk S2).
export default function Missing() {
  notFound();
}
