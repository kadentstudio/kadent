import { ArrowDown, MapPin } from "lucide-react";
import { CtaButton } from "@/components/ui/cta-button";
import { OrangeDot } from "@/components/ui/section";
import { WordmarkRibbon } from "@/components/ui/wordmark-ribbon";

export function Hero() {
  return (
    <section className="relative w-full h-[calc(100svh-4rem)] min-h-[560px] flex flex-col overflow-hidden">
      <WordmarkRibbon />

      {/* Full-hero dark overlay */}
      <div aria-hidden className="absolute inset-0 bg-ink/[0.93]" />

      {/* Headline + CTAs */}
      <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16 flex-1 flex flex-col justify-center py-10">
        <h1 className="editorial text-paper text-[clamp(2.25rem,min(7.5vw,10vh),6.5rem)] leading-[0.95]">
          <span className="block rise rise-1">El internet de su empresa</span>
          <span className="block rise rise-2">
            <span className="italic-soft">cumplió</span> diez años.
          </span>
          <span className="block rise rise-3">
            Su negocio, <span className="italic-soft">no</span>
            <OrangeDot />
          </span>
        </h1>

        <div className="mt-7 sm:mt-10 max-w-2xl rise rise-4">
          <p className="text-alabaster/85 text-base sm:text-lg leading-relaxed">
            Modernizamos productos web para empresas que dejaron de iterar hace
            años. Sin parar la operación. Sin reemplazar a su equipo.
          </p>

          <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <CtaButton href="#contacto" size="default">
              Agendar diagnóstico
            </CtaButton>
            <CtaButton href="#enfoque" variant="secondary">
              Ver el enfoque
            </CtaButton>
          </div>
        </div>
      </div>

      {/* Bottom dateline */}
      <div className="relative">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16 py-3 flex items-center justify-between gap-6 rise rise-5 border-t border-paper/[0.08]">
          <span className="label-mono text-alabaster/60 flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-blaze animate-pulse" />
            Disponible Q3 2026
          </span>
          <span className="label-mono text-alabaster/50 hidden md:flex items-center gap-1.5">
            <MapPin aria-hidden strokeWidth={1.5} className="size-3" />
            10°30′N — 66°55′W · Venezuela
          </span>
          <span className="label-mono text-alabaster/50 flex items-center gap-1.5">
            <ArrowDown aria-hidden strokeWidth={1.5} className="size-3" />
            KDS-001 · ED. 2026
          </span>
        </div>
      </div>
    </section>
  );
}
