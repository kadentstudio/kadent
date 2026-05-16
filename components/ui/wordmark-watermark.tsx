import Image from "next/image";

type Props = {
  className?: string;
  intensity?: "subtle" | "strong";
};

export function WordmarkWatermark({
  className = "",
  intensity = "subtle",
}: Props) {
  const opacity = intensity === "strong" ? "opacity-[0.08]" : "opacity-[0.05]";
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center ${className}`}
    >
      <div
        className={`hidden sm:block relative w-[150%] aspect-[2880/900] ${opacity} drift`}
      >
        <Image
          src="/logo_files/KADENT_LOGOS/wordmark/kadent-wordmark-paper.png"
          alt=""
          fill
          priority
          sizes="150vw"
          className="object-contain"
        />
      </div>
      <div
        className={`sm:hidden relative w-[90%] aspect-square ${opacity} drift`}
      >
        <Image
          src="/logo_files/KADENT_LOGOS/icons/k-transparent-white-1024.png"
          alt=""
          fill
          priority
          sizes="90vw"
          className="object-contain"
        />
      </div>
    </div>
  );
}
