"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=75",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=75",
  },
  {
    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=75",
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=75",
  },
  {
    src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=75",
  },
  {
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=75",
  },
  {
    src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=75",
  },
  {
    src: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=900&q=75",
  },
];

function MarqueeRow({
  direction,
  duration,
  images,
}: {
  direction: "left" | "right";
  duration: string;
  images: typeof slides;
}) {
  const track = [...images, ...images];

  return (
    <div className="relative overflow-hidden py-1.5">
      <div
        className={`flex w-max gap-3 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
        style={{ animationDuration: duration }}
      >
        {track.map((item, i) => (
          <div
            key={`${item.src}-${i}`}
            className="relative h-[140px] w-[220px] shrink-0 overflow-hidden sm:h-[170px] sm:w-[280px] md:h-[200px] md:w-[320px]"
          >
            <Image
              src={item.src}
              alt=""
              fill
              sizes="320px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroMarquee() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const rowA = slides;
  const rowB = [...slides].reverse();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-komar-mist" />

      {ready ? (
        <div
          className="absolute inset-0 flex flex-col justify-center gap-3 opacity-50 sm:gap-4 sm:opacity-55"
          style={{
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
            maskImage:
              "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
          }}
        >
          <div className="-rotate-[1.5deg] scale-[1.08]">
            <MarqueeRow direction="left" duration="55s" images={rowA} />
          </div>
          <div className="rotate-[1.5deg] scale-[1.08]">
            <MarqueeRow direction="right" duration="65s" images={rowB} />
          </div>
          <div className="-rotate-[1deg] scale-[1.08] max-sm:hidden">
            <MarqueeRow direction="left" duration="70s" images={rowA} />
          </div>
        </div>
      ) : null}

      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-komar-mist to-transparent sm:h-32" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-komar-mist to-transparent sm:h-36" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.78) 38%, rgba(255,255,255,0.55) 62%, rgba(255,255,255,0.7) 100%), radial-gradient(ellipse 70% 50% at 85% 40%, rgba(212,17,42,0.06), transparent 55%)",
        }}
      />
    </div>
  );
}
