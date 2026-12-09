import type { MetadataRoute } from "next";

// Del paquete de marca "Zelanto web" (manifest.js), en TypeScript.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Zelanto",
    short_name: "Zelanto",
    description: "Cuidamos tu patrimonio",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#1F3A5F",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
