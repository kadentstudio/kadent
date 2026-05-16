import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { OrangeDot, Section } from "@/components/ui/section";

const items = [
  {
    id: "operacion",
    q: "¿Cómo modernizan sin parar mi operación?",
    a: "Revisamos lo que tienen hoy. Identificamos qué se puede mejorar sin tocar lo crítico. Avanzamos por fases cortas — cada una medible y sin sorpresas. Su operación sigue corriendo mientras el producto mejora por debajo.",
  },
  {
    id: "equipo",
    q: "¿Trabajan con mi equipo o lo reemplazan?",
    a: "Trabajamos junto a su gente. Documentamos todo y hacemos sesiones en conjunto. Cuando terminamos, su equipo puede seguir solo. No buscamos que dependan de nosotros.",
  },
  {
    id: "costo",
    q: "¿Cuánto cuesta?",
    a: "Depende del alcance y del estado actual del producto. Después del diagnóstico de 30 minutos les damos un rango concreto — sin compromiso de seguir con nosotros.",
  },
  {
    id: "tiempo",
    q: "¿Cuánto tarda un proyecto?",
    a: "Las modernizaciones empiezan a dar resultados en 3 a 6 semanas. Un producto nuevo, entre 2 y 4 meses para una primera versión desplegada.",
  },
  {
    id: "post",
    q: "¿Qué pasa cuando entregan?",
    a: "Pueden quedarse con todo y operarlo internamente, o seguir con nosotros como equipo continuo. Las dos opciones quedan claras desde el inicio, no como sorpresa al final.",
  },
  {
    id: "geografia",
    q: "¿Trabajan con clientes fuera de Venezuela?",
    a: "Sí. Trabajamos remoto con empresas en LATAM, Estados Unidos y Europa. Cuando el método es claro y la comunicación es ordenada, la distancia no es problema.",
  },
];

export function Faq() {
  return (
    <Section id="faq" number="§ 06" label="Preguntas frecuentes">
      <div className="max-w-4xl mb-20">
        <h2 className="editorial text-paper text-[clamp(2.25rem,6vw,5rem)] reveal">
          Preguntas que siempre <span className="italic-soft">salen</span>
          <OrangeDot />
        </h2>
      </div>

      <Accordion className="max-w-4xl reveal" defaultValue={[]}>
        {items.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger>
              <h3 className="font-display text-paper text-xl md:text-2xl leading-snug pr-4">
                {item.q}
              </h3>
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-alabaster/75 text-base md:text-lg leading-relaxed max-w-3xl">
                {item.a}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
