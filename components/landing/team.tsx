import Image from "next/image";
import { OrangeDot, Section } from "@/components/ui/section";

const founders = [
  {
    n: "01",
    name: "Angel Antón",
    role: "Fullstack · Diseño",
    photo: "/profile_pics/angel-2.png",
  },
  {
    n: "02",
    name: "David Brito",
    role: "Fullstack · Infraestructura",
    photo: "/profile_pics/david.jpeg",
  },
  {
    n: "03",
    name: "Alexei Hernández",
    role: "Fullstack · Producto",
    photo: "/profile_pics/alexei.jpeg",
  },
  {
    n: "04",
    name: "Osmary Barriga",
    role: "Backend · Analista de datos",
    photo: "/profile_pics/osmary.jpeg",
  },
];

export function Team() {
  return (
    <Section id="equipo" number="§ 05" label="Equipo fundador">
      <div className="max-w-4xl mb-20">
        <h2 className="editorial text-paper text-[clamp(2.25rem,6vw,5rem)] reveal">
          Quienes le hablan son quienes{" "}
          <span className="italic-soft">construyen</span>
          <OrangeDot />
        </h2>
        <p className="mt-6 text-alabaster/70 text-lg max-w-2xl reveal">
          Sin intermediarios. Las mismas personas que lo asesoran son las que
          escriben el código.
        </p>
      </div>

      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-paper/[0.08]">
        {founders.map((f) => (
          <li key={f.name} className="bg-ink reveal group">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={f.photo}
                alt={f.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 group-hover:scale-[1.03]"
              />

              {/* Dark gradient overlay — stronger at bottom for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-40" />

              {/* Blaze accent line on hover */}
              <div className="absolute bottom-0 left-0 h-[2px] w-full bg-blaze origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />

              {/* Number — top left */}
              <span className="absolute top-4 left-5 label-mono text-alabaster/40 transition-colors duration-500 group-hover:text-blaze">
                {f.n}
              </span>
            </div>

            <div className="p-5 pt-5">
              <h3 className="editorial text-paper text-2xl leading-tight">
                {f.name}
              </h3>
              <p className="label-mono text-alabaster/50 mt-3">{f.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
