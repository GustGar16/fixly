/**
 * Cookies de sesión. Solo se usa en el servidor de Next.js (route handlers).
 *
 * - fixly_at: access token (60 min), httpOnly.
 * - fixly_rt: refresh token (30 días), httpOnly.
 * - fixly_user: nombre y rol para la interfaz (sin tokens), legible por la página.
 */
import type { NextResponse } from "next/server";
import {
  ACCESS_COOKIE,
  API_URL,
  REFRESH_COOKIE,
  REFRESH_MAX_AGE,
  SECURE_COOKIES,
  USER_COOKIE,
} from "@/lib/api/config";
import type { SessionUser } from "@/lib/api/types";

type AccessToken = { access_token: string; expires_in: number };

const base = { httpOnly: true, secure: SECURE_COOKIES, sameSite: "lax" as const, path: "/" };

export function setAccessCookie(res: NextResponse, token: AccessToken) {
  // Expira un minuto antes que el token para que nunca se mande uno vencido.
  res.cookies.set(ACCESS_COOKIE, token.access_token, {
    ...base,
    maxAge: Math.max(token.expires_in - 60, 60),
  });
}

export function setSessionCookies(
  res: NextResponse,
  tokens: AccessToken & { refresh_token: string },
  user: SessionUser,
) {
  setAccessCookie(res, tokens);
  res.cookies.set(REFRESH_COOKIE, tokens.refresh_token, { ...base, maxAge: REFRESH_MAX_AGE });
  setUserCookie(res, user);
}

/** Nombre y rol para la interfaz. Se reescribe cuando el cliente cambia su perfil. */
export function setUserCookie(res: NextResponse, user: SessionUser) {
  // La librería de cookies se encarga de codificar el valor.
  res.cookies.set(USER_COOKIE, JSON.stringify(user), {
    ...base,
    httpOnly: false,
    maxAge: REFRESH_MAX_AGE,
  });
}

export function clearSessionCookies(res: NextResponse) {
  for (const name of [ACCESS_COOKIE, REFRESH_COOKIE, USER_COOKIE]) {
    res.cookies.set(name, "", { ...base, httpOnly: name !== USER_COOKIE, maxAge: 0 });
  }
}

/** Pide un access token nuevo con el refresh token. null si la sesión ya no sirve. */
export async function refreshAccessToken(refreshToken: string): Promise<AccessToken | null> {
  try {
    const res = await fetch(`${API_URL}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refreshToken }),
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as AccessToken;
  } catch {
    return null;
  }
}

/** Primer nombre para saludar ("Laura Pérez" -> "Laura"). */
export function sessionUserFrom(user: { name: string; role: SessionUser["role"] }): SessionUser {
  return { name: user.name.split(" ")[0] ?? user.name, role: user.role };
}
