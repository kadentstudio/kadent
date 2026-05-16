import { Mail, Phone, AtSign } from "lucide-react";
import { CtaButton } from "@/components/ui/cta-button";
import { OrangeDot } from "@/components/ui/section";
import { WordmarkWatermark } from "@/components/ui/wordmark-watermark";

export function CtaFinal() {
  return (
    <section
      id="contacto"
      className="relative w-full min-h-[90vh] flex items-center overflow-hidden border-t border-paper/[0.06]"
    >
      <WordmarkWatermark intensity="strong" />

      <div className="relative mx-auto w-full max-w-5xl px-6 sm:px-10 lg:px-16 py-32 text-center">
        <p className="label-mono text-blaze mb-8 reveal-soft flex items-center justify-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-blaze animate-pulse" />
          Aceptamos 3 proyectos para Q3 2026
        </p>

        <h2 className="editorial text-paper text-[clamp(2.5rem,9vw,8rem)] leading-[0.95] reveal">
          Conversemos <span className="italic-soft">treinta</span> minutos
          <OrangeDot />
        </h2>

        <p className="mt-10 max-w-2xl mx-auto text-alabaster/80 text-lg sm:text-xl leading-relaxed reveal">
          Salimos con un diagnóstico, no con una propuesta. Si encaja, seguimos
          hablando. Si no, llévense el diagnóstico de todas formas.
        </p>

        <div className="mt-14 flex flex-col gap-6 items-center reveal-soft">
          <CtaButton href="mailto:kadentstudio@gmail.com" size="large">
            Agendar diagnóstico
          </CtaButton>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 items-center label-mono text-alabaster/55">
            <a
              href="mailto:kadentstudio@gmail.com"
              className="group inline-flex items-center gap-2 hover:text-blaze transition-colors"
            >
              <Mail
                aria-hidden
                strokeWidth={1.5}
                className="size-3.5 text-alabaster/45 group-hover:text-blaze transition-colors"
              />
              kadentstudio@gmail.com
            </a>
            <span aria-hidden className="text-blaze hidden sm:inline">·</span>
            <a
              href="tel:+584220307362"
              className="group inline-flex items-center gap-2 hover:text-blaze transition-colors"
            >
              <Phone
                aria-hidden
                strokeWidth={1.5}
                className="size-3.5 text-alabaster/45 group-hover:text-blaze transition-colors"
              />
              +58 422-0307362
            </a>
            <span aria-hidden className="text-blaze hidden sm:inline">·</span>
            <a
              href="https://instagram.com/kadentstudio"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 hover:text-blaze transition-colors"
            >
              <AtSign
                aria-hidden
                strokeWidth={1.5}
                className="size-3.5 text-alabaster/45 group-hover:text-blaze transition-colors"
              />
              @kadentstudio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
