"use client";

/** Mis autos dentro del perfil: agregar, editar y eliminar (uno a la vez). */
import { useState } from "react";
import { Car, Pencil, Plus, Trash2 } from "lucide-react";
import { api, useApi } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { Vehicle } from "@/lib/api/types";
import VehicleForm from "@/components/account/VehicleForm";
import VehicleEditForm from "@/components/account/VehicleEditForm";
import { Alert, Card, LoadingBlock } from "@/components/ui/form";
import Button from "@/components/ui/Button";

export default function VehiclesSection() {
  const { data, loading, error, reload } = useApi<Vehicle[]>("/vehicles");
  // "new": agregando uno; un id: editando ese; null: solo la lista.
  const [editing, setEditing] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  if (loading && !data) return <LoadingBlock />;
  if (error) return <Alert tone="error">{error.message}</Alert>;
  const vehicles = data ?? [];

  const open = (id: string | null) => {
    setActionError(null);
    setConfirmId(null);
    setEditing(id);
  };

  const remove = async (id: string) => {
    setActionError(null);
    try {
      await api(`/vehicles/${id}`, { method: "DELETE" });
      setConfirmId(null);
      await reload();
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : "No se pudo eliminar");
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
          <h3 className="mb-5 font-semibold text-zelanto-navy">Agregar auto</h3>
          <VehicleForm onSaved={saved} onCancel={() => open(null)} />
        </Card>
      ) : (
        <Button type="button" variant="secondary" onClick={() => open("new")} className="px-4">
          <Plus className="h-4 w-4" aria-hidden /> Agregar auto
        </Button>
      )}
      {!vehicles.length && editing !== "new" && (
        <p className="text-sm text-zelanto-ink/60">Aún no registras autos. Agrégalos aquí o al agendar.</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {vehicles.map((vehicle) =>
          editing === vehicle.id ? (
            <Card key={vehicle.id} className="sm:col-span-2">
              <VehicleEditForm vehicle={vehicle} onSaved={saved} onCancel={() => open(null)} />
            </Card>
          ) : (
            <Card key={vehicle.id} className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zelanto-navy/8 text-zelanto-navy">
                  <Car className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-zelanto-navy">{vehicle.display_name}</p>
                  {vehicle.nickname && <p className="text-sm text-zelanto-ink/60">{vehicle.nickname}</p>}
                  <p className="text-sm text-zelanto-ink/60">
                    {[vehicle.color, vehicle.plate].filter(Boolean).join(" · ") || "Sin color ni placas"}
                  </p>
                </div>
                <span className="rounded-full bg-zelanto-blue/15 px-2.5 py-0.5 text-xs font-medium text-zelanto-navy">
                  {vehicle.size_class.name}
                </span>
              </div>
              {confirmId === vehicle.id ? (
                <div className="flex items-center gap-3 text-sm">
                  <span>¿Eliminar este auto?</span>
                  <button type="button" onClick={() => remove(vehicle.id)} className="font-medium text-red-600 hover:underline">
                    Sí, eliminar
                  </button>
                  <button type="button" onClick={() => setConfirmId(null)} className="text-zelanto-ink/60 hover:underline">
                    No
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-5 text-sm">
                  <button
                    type="button"
                    onClick={() => open(vehicle.id)}
                    aria-label={`Editar ${vehicle.display_name}`}
                    className="inline-flex items-center gap-1.5 font-medium text-zelanto-navy hover:underline"
                  >
                    <Pencil className="h-4 w-4" aria-hidden /> Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmId(vehicle.id)}
                    aria-label={`Eliminar ${vehicle.display_name}`}
                    className="inline-flex items-center gap-1.5 text-zelanto-ink/55 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden /> Eliminar
                  </button>
                </div>
              )}
            </Card>
          ),
        )}
      </div>
    </div>
  );
}
