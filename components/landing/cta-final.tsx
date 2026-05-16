import { Mail, MessageCircle, AtSign } from "lucide-react";
import { CtaButton } from "@/components/ui/cta-button";
import { OrangeDot } from "@/components/ui/section";
import { WordmarkRibbon } from "@/components/ui/wordmark-ribbon";

const PHONE = "584220307362";
const EMAIL = "kadentstudio@gmail.com";
const WA_MESSAGE = encodeURIComponent(
  "Hola, me interesa agendar un diagnóstico con Kadent."
);

export function CtaFinal() {
  return (
    <section
      id="contacto"
      className="relative w-full min-h-[90vh] flex items-center overflow-hidden border-t border-paper/[0.06]"
    >
      <WordmarkRibbon />

      {/* Full dark overlay */}
      <div aria-hidden className="absolute inset-0 bg-ink/[0.93]" />

      <div className="relative mx-auto w-full max-w-5xl px-6 sm:px-10 lg:px-16 py-32 text-center">
        <p className="label-mono text-blaze mb-8 reveal-soft flex items-center justify-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-blaze animate-pulse" />
          3 espacios disponibles para Q3 2026
        </p>

        <h2 className="editorial text-paper text-[clamp(2.5rem,9vw,8rem)] leading-[0.95] reveal">
          Treinta minutos. Un diagnóstico{" "}
          <span className="italic-soft">gratis</span>
          <OrangeDot />
        </h2>

        <p className="mt-10 max-w-2xl mx-auto text-alabaster/80 text-lg sm:text-xl leading-relaxed reveal">
          Nos sentamos a entender su caso. Si tiene sentido trabajar juntos,
          seguimos. Si no, el diagnóstico es suyo de todas formas.
        </p>

        <div className="mt-14 flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center reveal-soft">
          <CtaButton
            href={`https://wa.me/${PHONE}?text=${WA_MESSAGE}`}
            size="large"
          >
            WhatsApp
          </CtaButton>
          <CtaButton href={`mailto:${EMAIL}`} size="large" variant="ghost">
            Email
          </CtaButton>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-6 items-center justify-center label-mono text-alabaster/55 reveal-soft">
          <a
            href={`https://wa.me/${PHONE}?text=${WA_MESSAGE}`}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 hover:text-blaze transition-colors"
          >
            <MessageCircle
              aria-hidden
              strokeWidth={1.5}
              className="size-3.5 text-alabaster/45 group-hover:text-blaze transition-colors"
            />
            +58 422-0307362
          </a>
          <span aria-hidden className="text-blaze hidden sm:inline">
            ·
          </span>
          <a
            href={`mailto:${EMAIL}`}
            className="group inline-flex items-center gap-2 hover:text-blaze transition-colors"
          >
            <Mail
              aria-hidden
              strokeWidth={1.5}
              className="size-3.5 text-alabaster/45 group-hover:text-blaze transition-colors"
            />
            {EMAIL}
          </a>
          <span aria-hidden className="text-blaze hidden sm:inline">
            ·
          </span>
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
    </section>
  );
}
