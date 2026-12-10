"use client";

/** Mis direcciones dentro del perfil: agregar, editar, eliminar y elegir la predeterminada. */
import { useState } from "react";
import { MapPin, Pencil, Plus, Trash2 } from "lucide-react";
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

export default function AddressesSection() {
  const { data, loading, error, reload } = useApi<Address[]>("/addresses");
  // "new": agregando una; un id: editando esa; null: solo la lista.
  const [editing, setEditing] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  if (loading && !data) return <LoadingBlock />;
  if (error) return <Alert tone="error">{error.message}</Alert>;
  const addresses = data ?? [];

  const open = (id: string | null) => {
    setActionError(null);
    setConfirmId(null);
    setEditing(id);
  };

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

  const saved = async () => {
    setEditing(null);
    await reload();
  };

  return (
    <div className="space-y-4">
      {actionError && <Alert tone="error">{actionError}</Alert>}
      {editing === "new" ? (
        <Card>
          <h3 className="mb-5 font-semibold text-zelanto-navy">Agregar dirección</h3>
          <AddressForm onSaved={saved} onCancel={() => open(null)} />
        </Card>
      ) : (
        <Button type="button" variant="secondary" onClick={() => open("new")} className="px-4">
          <Plus className="h-4 w-4" aria-hidden /> Agregar dirección
        </Button>
      )}
      {!addresses.length && editing !== "new" && (
        <p className="text-sm text-zelanto-ink/60">Aún no registras direcciones. Agrégalas aquí o al agendar.</p>
      )}
      <div className="space-y-4">
        {addresses.map((address) => {
          const name = address.alias ?? "Dirección";
          return editing === address.id ? (
            <Card key={address.id}>
              <h3 className="mb-5 font-semibold text-zelanto-navy">Editar {name.toLowerCase() === "dirección" ? "dirección" : `“${name}”`}</h3>
              <AddressForm address={address} submitLabel="Guardar cambios" onSaved={saved} onCancel={() => open(null)} />
            </Card>
          ) : (
            <Card key={address.id} className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-zelanto-navy" aria-hidden />
                <div className="flex-1">
                  <p className="font-semibold text-zelanto-navy">
                    {name}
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
              {confirmId === address.id ? (
                <div className="flex flex-wrap items-center gap-3 text-sm">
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
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-5 text-sm">
                  <button
                    type="button"
                    onClick={() => open(address.id)}
                    aria-label={`Editar ${name}`}
                    className="inline-flex items-center gap-1.5 font-medium text-zelanto-navy hover:underline"
                  >
                    <Pencil className="h-4 w-4" aria-hidden /> Editar
                  </button>
                  {!address.is_default && (
                    <button
                      type="button"
                      onClick={() => act(`/addresses/${address.id}/default`, "POST")}
                      className="font-medium text-zelanto-navy hover:underline"
                    >
                      Usar como predeterminada
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setConfirmId(address.id)}
                    aria-label={`Eliminar ${name}`}
                    className="inline-flex items-center gap-1.5 text-zelanto-ink/55 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden /> Eliminar
                  </button>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
