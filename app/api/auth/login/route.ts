import { NextResponse } from "next/server";
import { API_URL } from "@/lib/api/config";
import { sessionUserFrom, setSessionCookies } from "@/lib/api/session";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const apiRes = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": request.headers.get("user-agent") ?? "",
    },
    body: JSON.stringify({ email: body?.email, password: body?.password }),
    cache: "no-store",
  });
  const data = await apiRes.json().catch(() => null);
  if (!apiRes.ok) return NextResponse.json(data, { status: apiRes.status });

  // Los tokens se quedan en cookies httpOnly; a la página solo le llega el usuario.
  const res = NextResponse.json({ user: data.user });
  setSessionCookies(res, data, sessionUserFrom(data.user));
  return res;
}
