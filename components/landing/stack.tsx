import { OrangeDot, Section } from "@/components/ui/section";

const tech = [
  "Next.js",
  "TypeScript",
  "React",
  "Node",
  "PostgreSQL",
  "Tailwind",
  "Prisma",
  "AWS",
  "Vercel",
  "Stripe",
  "tRPC",
  "Playwright",
];

export function Stack() {
  return (
    <Section number="§ 04" label="Stack">
      <div className="max-w-4xl mb-16">
        <h2 className="editorial text-paper text-[clamp(2.25rem,6vw,5rem)] leading-[1.0] reveal">
          Trabajamos con la tecnología{" "}
          <span className="italic-soft">que sirva al producto</span>
          <OrangeDot />
        </h2>
        <p className="mt-8 text-alabaster/70 text-lg max-w-2xl reveal">
          Tenemos opinión fuerte sobre cuál es. El stack se decide caso por
          caso, pero estos son nuestros defaults cuando arrancamos de cero.
        </p>
      </div>

      <div className="reveal-soft overflow-hidden relative">
        <div className="flex gap-12 marquee-track whitespace-nowrap">
          {[...tech, ...tech].map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="editorial text-paper/85 text-[clamp(3rem,8vw,7rem)] leading-none inline-flex items-center gap-12"
            >
              {t}
              <span className="brand-dot" aria-hidden>
                •
              </span>
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
      </div>
    </Section>
  );
}
