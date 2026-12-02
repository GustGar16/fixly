"use client";

/**
 * Lista con búsqueda (como Select2): se escribe para filtrar y se elige con el mouse
 * o el teclado (flechas, Enter, Esc). Basado en Headless UI, que resuelve la
 * accesibilidad. La búsqueda ignora acentos y mayúsculas ("alvaro" encuentra
 * "Álvaro Obregón").
 *
 * allowCustom: permite usar lo que se escribió aunque no esté en la lista (p. ej.
 * una colonia nueva que aún no aparece en el catálogo).
 */
import { useMemo, useState } from "react";
import {
  Combobox as HeadlessCombobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import { Check, ChevronsUpDown, Plus } from "lucide-react";
import { inputClass } from "@/components/ui/form";
import { cn } from "@/lib/utils";

export type ComboOption = { value: string; label: string; hint?: string };

const MAX_VISIBLE = 200;

export function normalizeText(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

export default function Combobox({
  id,
  options,
  value,
  onChange,
  placeholder,
  disabled,
  allowCustom = false,
  emptyText = "Sin resultados",
  invalid = false,
}: {
  id?: string;
  options: ComboOption[];
  value: string | null;
  onChange: (value: string | null) => void;
  placeholder?: string;
  disabled?: boolean;
  allowCustom?: boolean;
  emptyText?: string;
  invalid?: boolean;
}) {
  const [query, setQuery] = useState("");

  const selected =
    options.find((option) => option.value === value) ??
    (allowCustom && value ? { value, label: value } : null);

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    return q ? options.filter((option) => normalizeText(option.label).includes(q)) : options;
  }, [options, query]);

  const typed = query.trim();
  const showCustom =
    allowCustom && typed.length > 0 && !options.some((o) => normalizeText(o.label) === normalizeText(typed));

  return (
    <HeadlessCombobox
      value={selected}
      by="value"
      onChange={(option: ComboOption | null) => onChange(option?.value ?? null)}
      onClose={() => setQuery("")}
      disabled={disabled}
      immediate
    >
      <div className="relative">
        <ComboboxInput
          id={id}
          autoComplete="off"
          aria-invalid={invalid || undefined}
          className={cn(inputClass, "pr-10", invalid && "border-red-400")}
          placeholder={placeholder}
          displayValue={(option: ComboOption | null) => option?.label ?? ""}
          onChange={(event) => setQuery(event.target.value)}
        />
        <ComboboxButton className="absolute inset-y-0 right-0 flex items-center px-3 text-brand-dark/40 hover:text-brand-primary">
          <ChevronsUpDown className="h-4 w-4" />
        </ComboboxButton>
      </div>
      <ComboboxOptions
        anchor="bottom start"
        className="z-50 max-h-64 w-[var(--input-width)] overflow-auto rounded-xl border border-brand-primary/10 bg-white p-1 shadow-soft [--anchor-gap:6px] empty:invisible"
      >
        {filtered.slice(0, MAX_VISIBLE).map((option) => (
          <ComboboxOption
            key={option.value}
            value={option}
            className="group flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm data-[focus]:bg-brand-primary/5"
          >
            <Check className="invisible h-4 w-4 shrink-0 text-brand-primary group-data-[selected]:visible" />
            <span className="flex-1">{option.label}</span>
            {option.hint && <span className="text-xs text-brand-dark/50">{option.hint}</span>}
          </ComboboxOption>
        ))}
        {showCustom && (
          <ComboboxOption
            value={{ value: typed, label: typed }}
            className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm text-brand-primary data-[focus]:bg-brand-primary/5"
          >
            <Plus className="h-4 w-4" /> Usar “{typed}”
          </ComboboxOption>
        )}
        {filtered.length === 0 && !showCustom && (
          <div className="px-3 py-2 text-sm text-brand-dark/50">{emptyText}</div>
        )}
      </ComboboxOptions>
    </HeadlessCombobox>
  );
}
