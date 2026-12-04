import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "CarryLocal",
    short_name: "CarryLocal",
    description: "Find moving jobs and manage bookings in Albany, NY.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#eff4f4",
    theme_color: "#102b36",
    icons: [
      { src: "/icons/carrylocal-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/carrylocal-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/carrylocal-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Browse jobs", url: "/jobs" },
      { name: "Worker dashboard", url: "/worker/dashboard" },
    ],
  };
}
