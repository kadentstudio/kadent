import { OrangeDot, Section } from "@/components/ui/section";

// TODO: reemplazar con datos reales (foto, nombre, contexto, LinkedIn).
const founders = [
  { n: "01", name: "Fundador 1", context: "Producto · Experiencia", linkedin: "#" },
  { n: "02", name: "Fundador 2", context: "Frontend · Sistemas", linkedin: "#" },
  { n: "03", name: "Fundador 3", context: "Backend · Infraestructura", linkedin: "#" },
  { n: "04", name: "Fundador 4", context: "Ingeniería · Entrega", linkedin: "#" },
];

export function Team() {
  return (
    <Section id="equipo" number="§ 05" label="Equipo fundador">
      <div className="max-w-4xl mb-20">
        <h2 className="editorial text-paper text-[clamp(2.25rem,6vw,5rem)] reveal">
          Los cuatro que firman el trabajo,{" "}
          <span className="italic-soft">lo construyen</span>
          <OrangeDot />
        </h2>
        <p className="mt-6 text-alabaster/70 text-lg max-w-2xl reveal">
          Sin comerciales que venden lo que después delegan a un junior.
        </p>
      </div>

      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-paper/[0.08]">
        {founders.map((f) => (
          <li key={f.name} className="bg-ink reveal">
            <div className="group">
              <div
                aria-hidden
                className="aspect-[4/5] w-full bg-ink-2 relative overflow-hidden flex items-end justify-start p-5"
              >
                {/* Placeholder: K. mark, very low contrast, replaced by real photo */}
                <span className="absolute inset-0 flex items-center justify-center editorial text-paper/[0.06] text-[12rem] leading-none select-none">
                  K<span className="text-blaze/30">.</span>
                </span>
                <span className="relative label-mono text-alabaster/40">
                  {f.n}
                </span>
              </div>
              <div className="p-5 pt-6">
                <h3 className="editorial text-paper text-2xl leading-tight">
                  {f.name}
                </h3>
                <p className="label-mono text-alabaster/50 mt-3">{f.context}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
