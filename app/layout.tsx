import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/layout/MotionProvider";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { site } from "@/lib/site";

// Manrope es la tipografía del logotipo.
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  // Aún no hay dominio: SITE_URL lo define al publicar (lo usan la imagen al compartir y las ligas absolutas).
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "lavado de autos a domicilio",
    "detallado automotriz CDMX",
    "lavado de autos CDMX",
    site.name,
  ],
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    type: "website",
    locale: "es_MX",
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#1F3A5F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX" className={manrope.variable}>
      <body className="min-h-screen flex flex-col bg-white text-zelanto-ink">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-zelanto-navy focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
        >
          Saltar al contenido
        </a>
        <MotionProvider>
          <Navbar />
          <main id="contenido" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
