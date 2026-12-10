"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Gift, MessageCircle, Tag } from "lucide-react";
import Button from "@/components/ui/Button";
import { useApi } from "@/lib/api/client";
import type { ReferralStatus, ReferralSummary, Reward } from "@/lib/api/types";
import { discountLabel, longDate } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * Código de referido del cliente, sus cupones por invitar y sus invitados (GET /referrals).
 * - El código solo se muestra y se comparte cuando el cliente ya terminó un servicio con
 *   precio (antes, el registro lo rechaza).
 * - Cuando un invitado termina y califica su primer servicio con precio, el cliente gana un
 *   cupón (solo él) que se aplica al confirmar su siguiente visita con precio.
 * - De cada invitado solo se ve el nombre con la inicial del apellido, cuándo se registró y
 *   en qué va: sabe que alguien usó su código sin ver datos personales.
 */
const STATUS: Record<ReferralStatus, { label: string; className: string }> = {
  REGISTERED: {
    label: "Sin servicios aún",
    className: "bg-zelanto-mist text-zelanto-ink/70",
  },
  FIRST_SERVICE: {
    label: "Hizo su primer servicio",
    className: "bg-zelanto-blue/15 text-zelanto-navy",
  },
  REWARDED: {
    label: "Ganaste un cupón",
    className: "bg-emerald-50 text-emerald-800",
  },
};
const VISIBLE = 5;

function RewardsNote({ rewards }: { rewards: Reward[] }) {
  const [first] = rewards;
  const expires = first.expires_at ? ` y vence el ${longDate(first.expires_at)}` : "";
  return (
    <p className="mt-6 flex gap-3 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
      <Tag className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <span>
        {rewards.length === 1
          ? `Tienes un cupón de ${discountLabel(first)} para tu siguiente servicio con precio. Se aplica al confirmar tu visita${expires}.`
          : `Tienes ${rewards.length} cupones de descuento: se usa uno por visita con precio, al confirmarla. El primero es de ${discountLabel(first)}${expires}.`}
      </span>
    </p>
  );
}

export default function ReferralCard({ code }: { code: string }) {
  const [origin, setOrigin] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const referrals = useApi<ReferralSummary>("/referrals");
  useEffect(() => setOrigin(window.location.origin), []);

  const link = `${origin}/register?ref=${encodeURIComponent(code)}`;
  const message = `Te recomiendo Zelanto para el cuidado de tu hogar. Regístrate con mi código ${code}: ${link}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const data = referrals.data;
  const items = data ? (showAll ? data.items : data.items.slice(0, VISIBLE)) : [];
  const active = Boolean(data?.code_active);
  const validity = data ? ` válido por ${data.reward_validity_days} días` : "";
  // Sin servicio todavía no hay a quién mostrar (salvo invitados de antes de esta regla).
  const showInvitees = !data || active || data.total > 0;

  return (
    <div className="rounded-2xl border border-zelanto-navy/10 bg-white p-6 shadow-card md:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zelanto-navy/5 text-zelanto-navy">
            <Gift className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </span>
          <div>
            <h2 className="text-lg font-semibold">Invita a alguien a Zelanto</h2>
            <p className="mt-1 max-w-md text-sm text-zelanto-ink/70">
              {data && !active
                ? `Tu código para invitar aparece aquí cuando termines tu primer servicio. Si tu invitado termina y califica el suyo, recibes un cupón de descuento${validity}.`
                : `Comparte tu código. Cuando tu invitado termine y califique su primer servicio, recibes un cupón de descuento${validity} para tu siguiente servicio con precio.`}
            </p>
          </div>
        </div>
        {active && (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={copy}
              aria-label={`Copiar el código ${code}`}
              className="inline-flex items-center justify-center gap-3 rounded-full border border-dashed border-zelanto-navy/30 px-5 py-3 font-semibold tracking-[0.18em] text-zelanto-navy transition-colors hover:bg-zelanto-mist focus:outline-none focus-visible:ring-2 focus-visible:ring-zelanto-blue"
            >
              {code}
              {copied ? (
                <Check className="h-4 w-4 text-emerald-700" aria-hidden />
              ) : (
                <Copy className="h-4 w-4" aria-hidden />
              )}
            </button>
            <span className="sr-only" role="status">
              {copied ? "Código copiado" : ""}
            </span>
            <Button
              href={`https://wa.me/?text=${encodeURIComponent(message)}`}
              variant="dark"
              className="whitespace-nowrap md:text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> Compartir por WhatsApp
            </Button>
          </div>
        )}
      </div>

      {data && data.rewards.length > 0 && <RewardsNote rewards={data.rewards} />}

      {showInvitees && (
        <section aria-labelledby="invitados-titulo" className="mt-6 border-t border-zelanto-navy/10 pt-5">
          <h3 id="invitados-titulo" className="text-sm font-semibold text-zelanto-navy">
            Tus invitados
          </h3>
          {referrals.loading && !data ? (
            <p className="mt-2 text-sm text-zelanto-ink/60">Cargando…</p>
          ) : referrals.error ? (
            <p className="mt-2 text-sm text-zelanto-ink/60">No pudimos cargar tus invitados. Intenta más tarde.</p>
          ) : !data || data.total === 0 ? (
            <p className="mt-2 text-sm text-zelanto-ink/60">Todavía nadie se registra con tu código.</p>
          ) : (
            <>
              <p className="mt-1 text-sm text-zelanto-ink/70">
                {data.total === 1 ? "1 persona usó tu código" : `${data.total} personas usaron tu código`}
                {" · "}
                {data.active === 1 ? "1 ya hizo su primer servicio" : `${data.active} ya hicieron su primer servicio`}
              </p>
              <ul className="mt-3 divide-y divide-zelanto-navy/10">
                {items.map((item, index) => {
                  const status = STATUS[item.status];
                  return (
                    <li
                      key={`${item.name}-${item.joined_at}-${index}`}
                      className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3"
                    >
                      <div>
                        <p className="font-medium text-zelanto-ink">{item.name}</p>
                        <p className="text-xs text-zelanto-ink/60">Se registró el {longDate(item.joined_at)}</p>
                      </div>
                      <span className={cn("rounded-full px-3 py-1 text-xs font-medium", status.className)}>
                        {status.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
              {data.items.length > VISIBLE && (
                <button
                  type="button"
                  onClick={() => setShowAll((value) => !value)}
                  aria-expanded={showAll}
                  className="mt-2 text-sm font-medium text-zelanto-navy underline-offset-2 hover:underline"
                >
                  {showAll ? "Ver menos" : `Ver todos (${data.items.length})`}
                </button>
              )}
              {data.total > data.items.length && (
                <p className="mt-2 text-xs text-zelanto-ink/55">Se muestran los {data.items.length} más recientes.</p>
              )}
            </>
          )}
        </section>
      )}
    </div>
  );
}
