"use client";

import { useState } from "react";
import { Car, Plus, Trash2 } from "lucide-react";
import { api, useApi } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { Vehicle } from "@/lib/api/types";
import VehicleForm from "@/components/account/VehicleForm";
import { Alert, Card, LoadingBlock } from "@/components/ui/form";
import Button from "@/components/ui/Button";

export default function MyVehiclesPage() {
  const { data, loading, error, reload } = useApi<Vehicle[]>("/vehicles");
  const [adding, setAdding] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  if (loading) return <LoadingBlock />;
  if (error) return <Alert tone="error">{error.message}</Alert>;
  const vehicles = data ?? [];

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Mis autos</h2>
        {!adding && (
          <Button type="button" variant="secondary" onClick={() => setAdding(true)} className="px-4">
            <Plus className="h-4 w-4" /> Agregar auto
          </Button>
        )}
      </div>
      {actionError && <Alert tone="error">{actionError}</Alert>}
      {adding && (
        <Card>
          <VehicleForm
            onSaved={async () => {
              setAdding(false);
              await reload();
            }}
            onCancel={() => setAdding(false)}
          />
        </Card>
      )}
      {!vehicles.length && !adding && (
        <p className="text-sm text-zelanto-ink/60">Aún no registras autos. Agrégalos aquí o al agendar.</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {vehicles.map((vehicle) => (
          <Card key={vehicle.id} className="flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zelanto-navy/8 text-zelanto-navy">
                <Car className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="flex-1">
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
              <button
                type="button"
                onClick={() => setConfirmId(vehicle.id)}
                className="inline-flex items-center gap-1.5 self-start text-sm text-zelanto-ink/55 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" /> Eliminar
              </button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
