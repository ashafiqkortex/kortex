import { notFound } from "next/navigation";

// Any address with no page lands here and shows app/not-found.tsx inside the site shell
// (header, footer, WhatsApp), with a 404 status (live-ready walk S2).
export default function Missing() {
  notFound();
}
