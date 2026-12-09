import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Liga con flecha en círculo. light: sobre fondo oscuro. Las externas abren en otra pestaña. */
export default function ArrowLink({
  href,
  children,
  light = false,
  className,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  const external = href.startsWith("http");
  const classes = cn(
    "group inline-flex items-center gap-3 rounded-full text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-zelanto-blue focus-visible:ring-offset-4",
    light ? "text-white focus-visible:ring-offset-zelanto-navy" : "text-zelanto-navy",
    className,
  );
  const content = (
    <>
      <span>{children}</span>
      <span
        aria-hidden
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 ease-calm motion-safe:group-hover:translate-x-1",
          light ? "bg-white text-zelanto-navy" : "bg-zelanto-navy text-white",
        )}
      >
        <ArrowRight className="h-4 w-4" />
      </span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
