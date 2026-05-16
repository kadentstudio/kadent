import { OrangeDot, Section } from "@/components/ui/section";

export function Problem() {
  return (
    <Section number="§ 01" label="El problema">
      <div className="max-w-4xl">
        <h2 className="editorial text-paper text-[clamp(2.25rem,6vw,5rem)] reveal">
          Su producto web cumple. Pero ya no{" "}
          <span className="italic-soft">impresiona</span>, no{" "}
          <span className="italic-soft">escala</span>, y su equipo no quiere
          <span className="italic-soft"> tocarlo</span>
          <OrangeDot />
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-3xl reveal">
          <p className="text-alabaster/75 text-base sm:text-lg leading-relaxed">
            Lo construyó otro proveedor hace años. Lo parcharon dos veces.
            Funciona — pero cada feature nueva cuesta tres veces lo que debería.
          </p>
          <p className="text-paper text-base sm:text-lg leading-relaxed border-l-2 border-blaze pl-6">
            Modernizar no es rehacer. Es decidir bien qué conservar y qué
            reemplazar.
          </p>
        </div>
      </div>
    </Section>
  );
}
