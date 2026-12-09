import SectionHeader from "@/components/shared/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import Rhombus from "@/components/ui/Rhombus";
import { workSteps } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Los pasos que reflejan el esmero: revisamos, cuidamos, ejecutamos, verificamos y entregamos. */
export default function ComoTrabajamos({ className }: { className?: string }) {
  return (
    <section id="como-trabajamos" className={cn("section-padding scroll-mt-24 bg-white", className)}>
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:px-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            eyebrow="Cómo trabajamos"
            title="Cinco pasos. El mismo cuidado en cada visita."
          />
        </div>
        <ol className="border-t border-zelanto-navy/10">
          {workSteps.map((step, i) => (
            <li key={step.title} className="border-b border-zelanto-navy/10">
              <Reveal delay={i * 0.05} className="grid grid-cols-[3rem_1fr] gap-x-4 py-8 md:grid-cols-[4rem_1fr_1.4fr] md:items-baseline md:gap-x-8">
                <span className="text-sm font-semibold tabular-nums text-zelanto-navy/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="flex items-center gap-3 text-2xl font-medium md:text-3xl">
                  <Rhombus className="hidden md:inline-block" />
                  {step.title}
                </h3>
                <p className="col-start-2 mt-2 leading-relaxed text-zelanto-ink/70 md:col-start-3 md:mt-0">
                  {step.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
