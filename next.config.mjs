/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Fotos de Unsplash: Next.js las optimiza y las sirve desde el propio sitio
    // (/_next/image), así que el navegador no depende de cargar el dominio de Unsplash.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
