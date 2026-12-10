/**
 * Proxy autenticado: /api/fixly/<ruta> -> API /<ruta>, con el access token de la
 * cookie. Si el token venció, lo renueva con el refresh token y reintenta una vez.
 * Si la sesión ya no sirve, borra las cookies y responde 401.
 * Las respuestas de /auth/me (ver o editar el perfil) actualizan la cookie fixly_user.
 */
import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, API_URL, REFRESH_COOKIE } from "@/lib/api/config";
import {
  clearSessionCookies,
  refreshAccessToken,
  sessionUserFrom,
  setAccessCookie,
  setUserCookie,
} from "@/lib/api/session";

export const dynamic = "force-dynamic";

// Las rutas de sesión que devuelven tokens solo se usan desde /api/auth/*. Las del panel
// (/staff, /admin y su login) no pasan por el sitio: viven en el panel, con su propia sesión.
const BLOCKED = [/^auth\/(login|register|token|refresh|logout)$/, /^auth\/panel(\/|$)/i, /^(admin|staff)(\/|$)/i];

type Context = { params: { path: string[] } };

async function forward(
  request: NextRequest,
  path: string,
  body: string | undefined,
  accessToken: string | undefined,
) {
  const url = new URL(`${API_URL}/${path}`);
  request.nextUrl.searchParams.forEach((value, key) => url.searchParams.append(key, value));
  const headers: Record<string, string> = { Accept: "application/json" };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  return fetch(url, { method: request.method, headers, body, cache: "no-store" });
}

async function handler(request: NextRequest, { params }: Context) {
  const path = params.path.map(encodeURIComponent).join("/");
  if (BLOCKED.some((pattern) => pattern.test(path))) {
    return NextResponse.json({ detail: "Ruta no disponible" }, { status: 404 });
  }

  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  let accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  let refreshed: Awaited<ReturnType<typeof refreshAccessToken>> = null;
  let refreshFailed = false;

  if (!accessToken && refreshToken) {
    refreshed = await refreshAccessToken(refreshToken);
    refreshFailed = refreshed === null;
    accessToken = refreshed?.access_token;
  }

  const body = ["GET", "HEAD"].includes(request.method) ? undefined : await request.text();
  let apiRes = await forward(request, path, body || undefined, accessToken);

  if (apiRes.status === 401 && refreshToken && !refreshed && !refreshFailed) {
    refreshed = await refreshAccessToken(refreshToken);
    refreshFailed = refreshed === null;
    if (refreshed) apiRes = await forward(request, path, body || undefined, refreshed.access_token);
  }

  const payload = apiRes.status === 204 ? null : await apiRes.text();
  const res = new NextResponse(payload, {
    status: apiRes.status,
    headers: { "Content-Type": apiRes.headers.get("content-type") ?? "application/json" },
  });
  if (refreshed) setAccessCookie(res, refreshed);
  if (path === "auth/me" && apiRes.ok && payload) {
    try {
      setUserCookie(res, sessionUserFrom(JSON.parse(payload)));
    } catch {
      // Respuesta inesperada: la cookie se queda como estaba.
    }
  }
  if (refreshFailed || (apiRes.status === 401 && refreshToken)) clearSessionCookies(res);
  return res;
}

export { handler as GET, handler as POST, handler as PATCH, handler as PUT, handler as DELETE };
