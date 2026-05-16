import Image from "next/image";
import { Mail, Phone, AtSign, MapPin } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full border-t border-paper/[0.1] bg-ink-2/40">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Image
                src="/logo_files/KADENT_LOGOS/icons/k-transparent-white-512.png"
                alt="Kadent Studio"
                width={32}
                height={32}
              />
              <span className="font-mono text-paper text-base tracking-[0.08em] uppercase font-semibold">
                Kadent Studio<span className="text-blaze">.</span>
              </span>
            </div>
            <p className="mt-6 font-mono text-alabaster/65 text-xs leading-relaxed tracking-wide max-w-sm">
              Modernización y desarrollo de productos web. Para empresas que
              decidieron dejar de improvisar su producto digital.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="label-mono text-alabaster/45 mb-5">Contacto</p>
            <ul className="space-y-3 text-paper/90 font-mono text-xs tracking-wide">
              <li>
                <a
                  href="mailto:kadentstudio@gmail.com"
                  className="group inline-flex items-center gap-3 hover:text-blaze transition-colors break-all"
                >
                  <Mail
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-4 text-alabaster/50 group-hover:text-blaze transition-colors shrink-0"
                  />
                  kadentstudio@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+584220307362"
                  className="group inline-flex items-center gap-3 hover:text-blaze transition-colors"
                >
                  <Phone
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-4 text-alabaster/50 group-hover:text-blaze transition-colors shrink-0"
                  />
                  +58 422-0307362
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/kadentstudio"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 hover:text-blaze transition-colors"
                >
                  <AtSign
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-4 text-alabaster/50 group-hover:text-blaze transition-colors shrink-0"
                  />
                  @kadentstudio
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="label-mono text-alabaster/45 mb-5">Ubicación</p>
            <p className="inline-flex items-center gap-3 text-paper/90 font-mono text-xs tracking-wide leading-relaxed">
              <MapPin
                aria-hidden
                strokeWidth={1.5}
                className="size-4 text-alabaster/50 shrink-0"
              />
              Venezuela
            </p>
            <p className="mt-2 font-mono text-alabaster/55 text-xs tracking-wide leading-relaxed">
              Trabajo remoto con LATAM, EE. UU. y Europa.
            </p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-paper/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="label-mono text-alabaster/45">
            © {year} Kadent Studio · Venezuela
          </span>
          <span className="label-mono text-alabaster/45">
            KDS-001 · ED. {year}
          </span>
        </div>
      </div>
    </footer>
  );
}
