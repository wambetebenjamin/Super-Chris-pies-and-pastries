import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "SUPER Chris Pies and Pastries",
    short_name: "SUPER Chris",
    description: "Pies, pastries, custom orders and baking classes in Nairobi, Kenya.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fff7f2",
    theme_color: "#e75b1e",
    icons: [
      { src: "/icons/app-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/app-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
