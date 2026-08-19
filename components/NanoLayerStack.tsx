"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Layer = {
  title: string;
  description: string;
};

export default function NanoLayerStack({
  layers,
  className = "",
}: {
  layers: Layer[];
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Below `sm` the card sits flush against the container's mobile
      // padding, so the entrance x-offset used at wider widths would push it
      // past the viewport edge mid-animation — drop it to a vertical-only
      // reveal there instead of risking horizontal overflow.
      const canOffsetX = window.matchMedia("(min-width: 640px)").matches;

      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 32, x: canOffsetX ? 24 : 0 },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 55%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const alt = `Exploded view of the SUNKOOL nano-ceramic film's five layers: ${layers
    .map((layer) => layer.title)
    .join(", ")}`;

  return (
    <div
      ref={containerRef}
      className={`relative flex min-h-[300px] w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-black p-4 sm:min-h-[560px] sm:p-8 lg:h-full lg:min-h-[640px] lg:p-10 ${className}`}
    >
      <div className="relative h-full max-h-[760px] w-full max-w-[820px]">
        <Image
          src="/images/layer.png"
          alt={alt}
          fill
          sizes="(min-width: 1024px) 57vw, 95vw"
          className="object-contain"
          priority={false}
        />
      </div>
    </div>
  );
}
