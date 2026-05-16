import { OrangeDot, Section } from "@/components/ui/section";

export function Problem() {
  return (
    <Section number="§ 01" label="El problema">
      <div className="max-w-4xl">
        <h2 className="editorial text-paper text-[clamp(2.25rem,6vw,5rem)] reveal">
          Funciona. Pero cada cambio{" "}
          <span className="italic-soft">cuesta más</span> de lo que debería
          <OrangeDot />
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-3xl reveal">
          <p className="text-alabaster/75 text-base sm:text-lg leading-relaxed">
            Hace lo que tiene que hacer — pero agregar algo nuevo ya no es
            rápido ni barato. Y con el tiempo, el sistema se volvió más freno
            que herramienta.
          </p>
          <p className="text-paper text-base sm:text-lg leading-relaxed border-l-2 border-blaze pl-6">
            Modernizar no es tumbar y reconstruir. Es decidir con criterio qué
            se queda y qué se reemplaza.
          </p>
        </div>
      </div>
    </Section>
  );
}
