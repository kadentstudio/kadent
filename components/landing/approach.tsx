import { ArrowRight } from "lucide-react";
import { OrangeDot, Section } from "@/components/ui/section";

const principles = [
  {
    n: "01",
    title: "Modernizar es decidir, no rehacer",
    body: "Auditamos primero. Cortamos código después. Lo que ya funciona se queda donde está. Lo que estorba, lo reemplazamos con criterio.",
  },
  {
    n: "02",
    title: "Su equipo es parte del proyecto, no espectador",
    body: "Trabajamos junto a quien va a mantener esto después. Documentamos. Hacemos pair. Nada de cajas negras ni dependencias eternas.",
  },
  {
    n: "03",
    title: "Stack opinionado, no dogmático",
    body: "Tenemos preferencias técnicas con razones. Si su contexto pide otra cosa, la usamos. La tecnología sirve al producto, no al revés.",
  },
  {
    n: "04",
    title: "Performance y mantenibilidad no son extras",
    body: "Son criterios de aceptación desde el día uno. Si el código se vuelve lento o frágil con el tiempo, fallamos.",
  },
];

export function Approach() {
  return (
    <Section id="enfoque" number="§ 02" label="Enfoque">
      <div className="max-w-4xl mb-20">
        <h2 className="editorial text-paper text-[clamp(2.25rem,6vw,5rem)] reveal">
          Cómo <span className="italic-soft">trabajamos</span>
          <OrangeDot />
        </h2>
        <p className="mt-6 text-alabaster/70 text-lg max-w-xl reveal">
          Cuatro principios. Sin excepciones.
        </p>
      </div>

      <ol className="space-y-0 max-w-6xl">
        {principles.map((p, i) => (
          <li
            key={p.n}
            className={`group grid grid-cols-[64px_1fr] md:grid-cols-[160px_1fr_auto] gap-6 md:gap-12 py-10 md:py-14 reveal ${
              i !== 0 ? "border-t border-paper/[0.08]" : ""
            }`}
          >
            <div className="font-mono text-cerulean text-2xl md:text-3xl pt-2 leading-none tracking-tight">
              {p.n}
            </div>
            <div className="max-w-2xl">
              <h3 className="editorial text-paper text-[clamp(1.5rem,3vw,2.5rem)] mb-4 leading-[1.1]">
                {p.title}
                <OrangeDot />
              </h3>
              <p className="text-alabaster/70 text-base md:text-lg leading-relaxed">
                {p.body}
              </p>
            </div>
            <div className="hidden md:flex items-start pt-3 text-blaze opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
              <ArrowRight aria-hidden strokeWidth={1.75} className="size-7" />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
