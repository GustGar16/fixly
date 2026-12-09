import { cn } from "@/lib/utils";

/** El rombo dorado del logotipo, como viñeta o separador discreto. */
export default function Rhombus({ className }: { className?: string }) {
  return <span aria-hidden className={cn("inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-zelanto-gold", className)} />;
}
