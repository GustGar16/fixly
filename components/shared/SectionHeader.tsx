import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** h1 en el encabezado de una página; h2 en las secciones. */
  as?: "h1" | "h2";
  light?: boolean;
  className?: string;
  /** id del título, para aria-labelledby de la sección. */
  id?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  light = false,
  className,
  id,
}: Props) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <Heading
        id={id}
        className={cn(
          "mt-5 font-medium leading-[1.08] text-balance",
          Heading === "h1" ? "text-4xl md:text-6xl" : "text-3xl md:text-5xl",
          light && "text-white",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className={cn("mt-5 text-base md:text-lg leading-relaxed", light ? "text-white/75" : "text-zelanto-ink/70")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
