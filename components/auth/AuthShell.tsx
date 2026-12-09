import type { ReactNode } from "react";

export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <section className="relative bg-zelanto-mist">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(77,163,255,0.18),transparent_60%)]"
      />
      <div className="container relative py-14 md:py-20">
        <div className="mx-auto max-w-md">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-semibold">{title}</h1>
            {subtitle && <p className="mt-3 text-zelanto-ink/70">{subtitle}</p>}
          </div>
          <div className="mt-8 rounded-2xl border border-zelanto-navy/10 bg-white p-6 md:p-8 shadow-card">
            {children}
          </div>
          {footer && <div className="mt-6 text-center text-sm text-zelanto-ink/70">{footer}</div>}
        </div>
      </div>
    </section>
  );
}
