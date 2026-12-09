"use client";

import { useState } from "react";
import { MapPin, Plus, Trash2 } from "lucide-react";
import { api, useApi } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { Address } from "@/lib/api/types";
import { LOCATION_LABELS } from "@/lib/format";
import AddressForm from "@/components/account/AddressForm";
import { Alert, Card, LoadingBlock } from "@/components/ui/form";
import Button from "@/components/ui/Button";

function yesNo(value: boolean | null) {
  return value === null ? "No sé" : value ? "Sí" : "No";
}

export default function MyAddressesPage() {
  const { data, loading, error, reload } = useApi<Address[]>("/addresses");
  const [adding, setAdding] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  if (loading) return <LoadingBlock />;
  if (error) return <Alert tone="error">{error.message}</Alert>;
  const addresses = data ?? [];

  const act = async (path: string, method: "POST" | "DELETE") => {
    setActionError(null);
    try {
      await api(path, { method });
      setConfirmId(null);
      await reload();
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : "No se pudo completar la acción");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Mis direcciones</h2>
        {!adding && (
          <Button type="button" variant="secondary" onClick={() => setAdding(true)} className="px-4">
            <Plus className="h-4 w-4" /> Agregar dirección
          </Button>
        )}
      </div>
      {actionError && <Alert tone="error">{actionError}</Alert>}
      {adding && (
        <Card>
          <AddressForm
            onSaved={async () => {
              setAdding(false);
              await reload();
            }}
            onCancel={() => setAdding(false)}
          />
        </Card>
      )}
      {!addresses.length && !adding && (
        <p className="text-sm text-zelanto-ink/60">Aún no registras direcciones. Agrégalas aquí o al agendar.</p>
      )}
      <div className="space-y-4">
        {addresses.map((address) => (
          <Card key={address.id} className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-zelanto-navy" />
              <div className="flex-1">
                <p className="font-semibold text-zelanto-navy">
                  {address.alias ?? "Dirección"}
                  {address.is_default && (
                    <span className="ml-2 rounded-full bg-zelanto-navy/10 px-2 py-0.5 text-xs font-medium">
                      Predeterminada
                    </span>
                  )}
                </p>
                <p className="text-sm text-zelanto-ink/70">{address.one_line}</p>
                <p className="mt-1 text-xs text-zelanto-ink/55">
                  {address.location_type ? LOCATION_LABELS[address.location_type] : "Lugar sin especificar"} · Agua:{" "}
                  {yesNo(address.has_water_access)} · Luz: {yesNo(address.has_power_access)}
                </p>
                {address.reference_notes && (
                  <p className="text-xs text-zelanto-ink/55">Referencias: {address.reference_notes}</p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              {!address.is_default && (
                <button
                  type="button"
                  onClick={() => act(`/addresses/${address.id}/default`, "POST")}
                  className="font-medium text-zelanto-navy hover:underline"
                >
                  Usar como predeterminada
                </button>
              )}
              {confirmId === address.id ? (
                <span className="flex items-center gap-3">
                  ¿Eliminar esta dirección?
                  <button
                    type="button"
                    onClick={() => act(`/addresses/${address.id}`, "DELETE")}
                    className="font-medium text-red-600 hover:underline"
                  >
                    Sí, eliminar
                  </button>
                  <button type="button" onClick={() => setConfirmId(null)} className="text-zelanto-ink/60 hover:underline">
                    No
                  </button>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmId(address.id)}
                  className="inline-flex items-center gap-1.5 text-zelanto-ink/55 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" /> Eliminar
                </button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
