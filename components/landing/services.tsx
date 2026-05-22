import { ArrowUpRight } from "lucide-react";
import { OrangeDot, Section } from "@/components/ui/section";

const services = [
  {
    n: "01",
    title: "Replatforming",
    body: "Actualizamos sistemas web antiguos a tecnología moderna sin interrumpir el servicio. Analizamos, planificamos y hacemos los cambios paso a paso para que todo siga funcionando correctamente.",
    for: "Para productos que llevan años acumulando deuda técnica.",
  },
  {
    n: "02",
    title: "Producto de cara al cliente",
    body: "Diseñamos y construimos el producto digital que sus clientes ven. Portales, e-commerce, aplicaciones web. De cero o sobre lo que ya existe.",
    for: "Para empresas listas para entregar algo que la gente disfrute usar.",
  },
  {
    n: "03",
    title: "Partner continuo",
    body: "Equipo extendido por iteraciones. Roadmap, ejecución, métricas. Sin contratos eternos. Renovamos cuando el trabajo lo justifica.",
    for: "Para quienes ya pasaron por una de las dos primeras.",
  },
];

export function Services() {
  return (
    <Section id="servicios" number="§ 03" label="Servicios">
      <div className="max-w-4xl mb-20">
        <h2 className="editorial text-paper text-[clamp(2.25rem,6vw,5rem)] reveal">
          Qué <span className="italic-soft">hacemos</span>
          <OrangeDot />
        </h2>
        <p className="mt-6 text-alabaster/70 text-lg max-w-xl reveal">
          Tres formas de trabajar juntos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 reveal border-t border-paper/[0.08]">
        {services.map((s, i) => (
          <article
            key={s.n}
            className={`service-card group p-8 md:p-10 flex flex-col gap-5 min-h-[360px] ${
              i !== 0 ? "md:border-l border-paper/[0.08]" : ""
            } ${i !== 0 ? "border-t md:border-t-0 border-paper/[0.08]" : ""}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-cerulean text-sm tracking-wider">
                {s.n}
              </span>
              <ArrowUpRight
                aria-hidden
                strokeWidth={1.75}
                className="size-5 text-blaze opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 -translate-y-0 group-hover:translate-x-0 group-hover:-translate-y-0.5"
              />
            </div>
            <h3 className="editorial text-paper text-3xl md:text-4xl leading-[1.05]">
              {s.title}
              <OrangeDot />
            </h3>
            <p className="text-alabaster/70 text-base leading-relaxed flex-1">
              {s.body}
            </p>
            <p className="label-mono text-alabaster/45 mt-4 pt-4 border-t border-paper/[0.08]">
              {s.for}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
