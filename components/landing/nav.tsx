import Image from "next/image";

const links = [
  { href: "#enfoque", label: "Enfoque" },
  { href: "#servicios", label: "Servicios" },
  { href: "#equipo", label: "Equipo" },
  { href: "#faq", label: "Preguntas" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 w-full bg-ink/70 backdrop-blur-xl border-b border-paper/[0.06]">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 h-16 flex items-center justify-between">
        <a
          href="#top"
          aria-label="Kadent Studio — inicio"
          className="flex items-center gap-2"
        >
          <Image
            src="/logo_files/KADENT_LOGOS/icons/k-transparent-white-512.png"
            alt="Kadent Studio"
            width={26}
            height={26}
            priority
          />
          <span className="hidden sm:inline label-mono text-alabaster/50 ml-3">
            Studio · Venezuela
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 font-mono text-xs tracking-[0.14em] uppercase text-alabaster/75">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contacto"
          className="font-mono text-xs tracking-[0.14em] uppercase font-medium text-paper border border-paper/20 px-4 py-2 hover:border-blaze hover:text-blaze transition-colors duration-200"
        >
          Conversemos
        </a>
      </div>
    </header>
  );
}
