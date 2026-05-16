import type { ReactNode } from "react";

type Props = {
  id?: string;
  children: ReactNode;
  className?: string;
  number?: string;
  label?: string;
};

export function Section({ id, children, className = "", number, label }: Props) {
  return (
    <section
      id={id}
      className={`relative w-full px-6 sm:px-10 lg:px-16 py-28 sm:py-40 border-t border-paper/[0.06] ${className}`}
    >
      {(number || label) && (
        <div className="mx-auto w-full max-w-6xl mb-16 sm:mb-20 flex items-start justify-between gap-6">
          <span className="section-meta">{number}</span>
          <span className="section-meta text-alabaster/40">{label}</span>
        </div>
      )}
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="label-mono text-cerulean mb-8">{children}</p>;
}

export function OrangeDot({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`text-blaze ${className}`}>
      .
    </span>
  );
}
