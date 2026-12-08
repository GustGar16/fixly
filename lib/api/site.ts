/**
 * Datos del sitio público que vienen de la API. Solo se usa en el servidor de Next.js
 * (páginas de servidor): manda el token de servicio, que nunca llega al navegador.
 */
import { API_URL, SITE_TOKEN } from "@/lib/api/config";
import type { SiteService } from "@/lib/api/types";

/** Cada cuánto se vuelve a pedir el catálogo (segundos). */
export const SITE_REVALIDATE = 60;

/**
 * Ramas activas con sus paquetes y precio "desde".
 * null si no se pudo cargar (API caída o token mal configurado): la página muestra un aviso.
 */
export async function getSiteServices(): Promise<SiteService[] | null> {
  if (!SITE_TOKEN) {
    console.error("[fixly] Falta FIXLY_SITE_TOKEN: no se puede cargar el catálogo de servicios.");
    return null;
  }
  try {
    const res = await fetch(`${API_URL}/site/services`, {
      headers: { Accept: "application/json", Authorization: `Bearer ${SITE_TOKEN}` },
      next: { revalidate: SITE_REVALIDATE, tags: ["site-services"] },
    });
    if (!res.ok) {
      console.error(`[fixly] /site/services respondió ${res.status}`);
      return null;
    }
    return (await res.json()) as SiteService[];
  } catch (error) {
    console.error("[fixly] No se pudo conectar con la API para el catálogo de servicios", error);
    return null;
  }
}
