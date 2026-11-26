import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Šmrčko Potrčko",
    short_name: "Potrčko",
    description: "Dostava bilo čega u Jagodini i okolini.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#df352d",
    icons: [
      { src: "/app-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/app-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
