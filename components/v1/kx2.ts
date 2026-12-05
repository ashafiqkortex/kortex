// Class for the root element of every newer-style (.kx2) page. Those pages, and only those,
// use Geist and Geist Mono (home-v2.css reads --font-geist-sans/--font-geist-mono), so the
// fonts are attached here rather than in a layout: next/font preloads a font only on the
// routes that import it, and the Field-style /v1 pages no longer download them.
import { geistSans, geistMono } from "@/lib/fonts";

export const KX2 = `kx2 kxv1 ${geistSans.variable} ${geistMono.variable}`;
