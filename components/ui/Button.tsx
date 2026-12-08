import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const sizeStyles = "px-6 py-3 text-sm md:text-base";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-brand-primary text-white hover:bg-brand-primary/90 shadow-soft hover:-translate-y-0.5",
  secondary:
    "bg-white text-brand-primary border border-brand-primary/15 hover:border-brand-primary/40 hover:bg-brand-bg",
  ghost: "bg-transparent text-brand-primary hover:bg-brand-primary/5",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe57] shadow-soft",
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
