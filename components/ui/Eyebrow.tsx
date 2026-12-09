import type { ReactNode } from "react";
import Rhombus from "@/components/ui/Rhombus";
import { cn } from "@/lib/utils";

/** Etiqueta pequeña en mayúsculas. light: sobre fondo oscuro. */
export default function Eyebrow({
  children,
  light = false,
  className,
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p className={cn("eyebrow inline-flex items-center gap-3", light ? "text-white/85" : "text-zelanto-navy", className)}>
      <Rhombus />
      {children}
    </p>
  );
}
