import { Car, Sparkles, Trees, Wrench, type LucideIcon } from "lucide-react";

/** Ícono de cada rama por su slug en la base. Una rama nueva sin ícono usa la llave. */
const CATEGORY_ICONS: Record<string, LucideIcon> = { car: Car, clean: Sparkles, garden: Trees };

export function categoryIcon(slug: string): LucideIcon {
  return CATEGORY_ICONS[slug] ?? Wrench;
}

/** Liga para agendar una rama. Sin sesión, middleware.ts manda al login y luego regresa aquí. */
export function bookHref(categorySlug: string): string {
  return `/book?${new URLSearchParams({ category: categorySlug }).toString()}`;
}
