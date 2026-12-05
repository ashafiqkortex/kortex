import type { MetadataRoute } from "next";

// Web app manifest (live-ready walk S11): name, brand charcoal and the existing icons.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kortex",
    short_name: "Kortex",
    description: "Custom AI + Automation platforms, built around your business and owned by you.",
    start_url: "/v1",
    display: "browser",
    background_color: "#1C1D1F",
    theme_color: "#1C1D1F",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
