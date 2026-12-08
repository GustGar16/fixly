/**
 * Configuración de la conexión con la API (FastAPI).
 *
 * El navegador nunca llama a la API directo: llama a /api/... de Next.js, que
 * agrega el token guardado en cookies httpOnly y reenvía la llamada. Así el
 * JavaScript de la página nunca ve los tokens.
 */

/** URL de la API vista desde el servidor de Next.js (no se expone al navegador). */
export const API_URL = process.env.FIXLY_API_URL ?? "http://localhost:8000";

/**
 * Token de servicio para las rutas /site/* de la API (mismo valor que SITE_API_TOKEN del
 * backend). Solo existe en el servidor: sin el prefijo NEXT_PUBLIC_, Next.js no lo manda
 * al navegador.
 */
export const SITE_TOKEN = process.env.FIXLY_SITE_TOKEN ?? "";

export const ACCESS_COOKIE = "fixly_at";
export const REFRESH_COOKIE = "fixly_rt";
/** Cookie legible por la página, solo para la interfaz (nombre y rol). Sin tokens. */
export const USER_COOKIE = "fixly_user";

export const REFRESH_MAX_AGE = 60 * 60 * 24 * 30; // 30 días, igual que la API

/**
 * Cookies solo por HTTPS en producción. Para probar `next start` en http://localhost
 * (Safari rechaza cookies Secure sin HTTPS), poner FIXLY_SECURE_COOKIES=false.
 */
export const SECURE_COOKIES = process.env.FIXLY_SECURE_COOKIES
  ? process.env.FIXLY_SECURE_COOKIES === "true"
  : process.env.NODE_ENV === "production";

/** Rutas que requieren sesión (también en middleware.ts). */
export const PROTECTED_PREFIXES = ["/account", "/book"];
