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
    q: "¿Cómo empezamos sin parar la operación?",
    a: "Auditamos lo que tienen hoy. Identificamos qué se puede modernizar sin tocar el flujo crítico. Planificamos cortes pequeños. La operación no se detiene — se va reemplazando por partes, y cada parte queda medible.",
  },
  {
    id: "equipo",
    q: "¿Trabajan con nuestro equipo interno, o lo reemplazan?",
    a: "Trabajamos junto a su equipo. Documentamos. Hacemos pair. Dejamos a la gente capaz de mantener lo que entregamos. No buscamos vendor lock-in. Si quieren, después del proyecto pueden seguir solos.",
  },
  {
    id: "costo",
    q: "¿Cuánto cuesta una modernización?",
    a: "Depende del alcance, del estado del producto, y del nivel de involucramiento de su equipo. Después del diagnóstico de 30 minutos podemos darles un rango concreto, sin compromiso de seguir con nosotros.",
  },
  {
    id: "tiempo",
    q: "¿Cuánto tarda un proyecto típico?",
    a: "Las modernizaciones por fases empiezan a entregar valor en 4 a 8 semanas. Un producto nuevo de cara al cliente toma entre 3 y 6 meses para una primera versión sólida y desplegada.",
  },
  {
    id: "post",
    q: "¿Qué pasa después de entregar?",
    a: "Pueden quedarse con el código y operarlo internamente, o seguir con nosotros como partner continuo. Las dos opciones quedan claras desde el inicio del proyecto, no como sorpresa al final.",
  },
  {
    id: "geografia",
    q: "¿Trabajan fuera de Venezuela?",
    a: "Sí. Trabajamos remoto con clientes en LATAM, Estados Unidos y Europa. La distancia no ha sido un problema cuando el método está claro y la comunicación es asíncrona por defecto.",
  },
];

export function Faq() {
  return (
    <Section id="faq" number="§ 06" label="Preguntas frecuentes">
      <div className="max-w-4xl mb-20">
        <h2 className="editorial text-paper text-[clamp(2.25rem,6vw,5rem)] reveal">
          Lo que suelen <span className="italic-soft">preguntarnos</span>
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
