import Image from "next/image";

type LogoProps = {
  className?: string;
  size?: "nav" | "footer";
  priority?: boolean;
};

/**
 * Single responsive box — avoids rendering two logos that can both show
 * when media queries / viewport emulation get out of sync.
 */
const sizeBox = {
  nav: "relative h-[4.25rem] w-[4.25rem] sm:h-[4.75rem] sm:w-[4.75rem] md:h-[5.25rem] md:w-[5.25rem]",
  footer: "relative h-14 w-14 sm:h-16 sm:w-16",
} as const;

const sizeHint = {
  nav: "(max-width: 640px) 68px, (max-width: 768px) 76px, 84px",
  footer: "64px",
} as const;

export function Logo({
  className = "",
  size = "nav",
  priority = false,
}: LogoProps) {
  return (
    <span
      className={`inline-block shrink-0 overflow-hidden ${sizeBox[size]} ${className}`}
    >
      <Image
        src="/logo-komar.png"
        alt="Komar Construções e Reformas"
        fill
        priority={priority}
        sizes={sizeHint[size]}
        className="object-contain object-center"
      />
    </span>
  );
}
