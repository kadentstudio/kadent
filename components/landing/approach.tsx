import { ArrowRight } from "lucide-react";
import { OrangeDot, Section } from "@/components/ui/section";

const principles = [
  {
    n: "01",
    title: "Primero entendemos, después tocamos código",
    body: "Antes de cambiar nada, auditamos lo que tienen. Lo que funciona se queda. Lo que estorba, lo reemplazamos con un plan claro.",
  },
  {
    n: "02",
    title: "Su equipo trabaja con nosotros, no espera por nosotros",
    body: "Involucramos a su gente desde el día uno. Documentamos todo. Cuando terminamos, su equipo puede seguir sin depender de nadie.",
  },
  {
    n: "03",
    title: "Elegimos tecnología por su contexto, no por moda",
    body: "Tenemos preferencias técnicas y razones para cada una. Pero si su proyecto pide otra cosa, la usamos. La herramienta sirve al producto.",
  },
  {
    n: "04",
    title: "Rápido y mantenible no son opcionales",
    body: "Velocidad y calidad de código son criterios de entrega desde el primer día. Si con el tiempo se vuelve lento o frágil, fallamos.",
  },
];

export function Approach() {
  return (
    <Section id="enfoque" number="§ 02" label="Enfoque">
      <div className="max-w-4xl mb-20">
        <h2 className="editorial text-paper text-[clamp(2.25rem,6vw,5rem)] reveal">
          Así <span className="italic-soft">trabajamos</span>
          <OrangeDot />
        </h2>
        <p className="mt-6 text-alabaster/70 text-lg max-w-xl reveal">
          Cuatro principios. En cada proyecto, sin falta.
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
