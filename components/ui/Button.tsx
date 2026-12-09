import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "dark" | "secondary" | "light" | "ghost" | "whatsapp";

const baseStyles =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-300 ease-calm focus:outline-none focus-visible:ring-2 focus-visible:ring-zelanto-blue focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const sizeStyles = "px-6 py-3 text-sm md:text-base";

/*
 * primary: azul claro con texto azul marino (regla de marca para botones).
 * dark: azul marino con texto blanco. light: contorno blanco sobre fondo oscuro.
 */
const variantStyles: Record<Variant, string> = {
  primary: "bg-zelanto-blue text-zelanto-navy hover:bg-[#71b6ff]",
  dark: "bg-zelanto-navy text-white hover:bg-[#28486f]",
  secondary:
    "bg-white text-zelanto-navy border border-zelanto-navy/15 hover:border-zelanto-navy/40 hover:bg-zelanto-mist",
  light: "border border-white/50 text-white hover:bg-white hover:text-zelanto-navy focus-visible:ring-offset-zelanto-navy",
  ghost: "bg-transparent text-zelanto-navy hover:bg-zelanto-navy/5",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe57]",
};

type BaseProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type LinkProps = BaseProps & { href: string } & Omit<
    ComponentProps<typeof Link>,
    "href" | "className" | "children"
  >;

type ButtonProps = BaseProps &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

export default function Button(props: LinkProps | ButtonProps) {
  const variant = props.variant ?? "primary";
  const classes = cn(
    baseStyles,
    sizeStyles,
    variantStyles[variant],
    props.className,
  );

  if ("href" in props && props.href) {
    const isExternal =
      props.href.startsWith("http") || props.href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a
          href={props.href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={(props as LinkProps)["aria-label"]}
        >
          {props.children}
        </a>
      );
    }
    // Pasa el resto de las props (aria-label, prefetch, etc.) a la liga.
    const { variant: _v, className: _c, children, href, ...linkRest } = props as LinkProps;
    void _v;
    void _c;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonProps;
  const {
    variant: _variant,
    className: _className,
    children,
    ...rest
  } = buttonProps;
  void _variant;
  void _className;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
