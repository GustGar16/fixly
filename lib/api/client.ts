"use client";

/**
 * Llamadas a la API desde el navegador (siempre a través de /api/fixly).
 */
import { useCallback, useEffect, useState } from "react";
import { ApiError, toApiError } from "@/lib/api/errors";
import type { SessionUser } from "@/lib/api/types";
import { USER_COOKIE } from "@/lib/api/config";

type Options = { method?: "GET" | "POST" | "PATCH" | "DELETE"; body?: unknown };

function goToLogin() {
  const next = encodeURIComponent(window.location.pathname + window.location.search);
  window.location.href = `/login?next=${next}`;
}

export async function api<T>(path: string, { method = "GET", body }: Options = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api/fixly${path}`, {
      method,
      headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
  } catch {
    throw new ApiError("No hay conexión. Revisa tu internet e intenta de nuevo.", 0);
  }
  if (res.status === 401) {
    goToLogin();
    throw new ApiError("Tu sesión expiró. Vuelve a iniciar sesión.", 401);
  }
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => null);
  if (!res.ok) throw toApiError(res.status, data);
  return data as T;
}

/** Llama a /api/auth/* (inicio y cierre de sesión). */
export async function authRequest<T>(action: "login" | "register" | "logout", body?: unknown): Promise<T> {
  const res = await fetch(`/api/auth/${action}`, {
    method: "POST",
    headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => null);
  if (!res.ok) throw toApiError(res.status, data);
  return data as T;
}

/** Carga datos de la API con estado de carga y error. path=null no carga nada. */
export function useApi<T>(path: string | null) {
  const [data, setData] = useState<T | undefined>(undefined);
  const [error, setError] = useState<ApiError | null>(null);
  const [loading, setLoading] = useState(Boolean(path));

  const reload = useCallback(async () => {
    if (!path) return;
    setLoading(true);
    setError(null);
    try {
      setData(await api<T>(path));
    } catch (err) {
      setError(err instanceof ApiError ? err : new ApiError("No se pudo cargar", 0));
    } finally {
      setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { data, error, loading, reload, setData };
}

/** Usuario de la sesión según la cookie de interfaz (no sirve para autorizar nada). */
export function readSessionUser(): SessionUser | null {
  if (typeof document === "undefined") return null;
  const raw = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${USER_COOKIE}=`))
    ?.slice(USER_COOKIE.length + 1);
  if (!raw) return null;
  try {
    return JSON.parse(decodeURIComponent(raw)) as SessionUser;
  } catch {
    return null;
  }
}

export function useSessionUser() {
  const [user, setUser] = useState<SessionUser | null>(null);
  useEffect(() => setUser(readSessionUser()), []);
  return user;
}
