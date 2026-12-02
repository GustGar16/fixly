import { NextResponse } from "next/server";
import { API_URL } from "@/lib/api/config";
import { sessionUserFrom, setSessionCookies } from "@/lib/api/session";

export const dynamic = "force-dynamic";

/** Crea la cuenta e inicia sesión de una vez. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const registerRes = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: body.name,
      email: body.email,
      phone: body.phone,
      password: body.password,
      referral_code_used: body.referral_code_used || null,
    }),
    cache: "no-store",
  });
  if (!registerRes.ok) {
    const data = await registerRes.json().catch(() => null);
    return NextResponse.json(data, { status: registerRes.status });
  }

  const loginRes = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": request.headers.get("user-agent") ?? "",
    },
    body: JSON.stringify({ email: body.email, password: body.password }),
    cache: "no-store",
  });
  const data = await loginRes.json().catch(() => null);
  if (!loginRes.ok) return NextResponse.json(data, { status: loginRes.status });

  const res = NextResponse.json({ user: data.user }, { status: 201 });
  setSessionCookies(res, data, sessionUserFrom(data.user));
  return res;
}
