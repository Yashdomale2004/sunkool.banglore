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
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 32, x: 24 },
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
      className={`relative flex min-h-[360px] w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-black p-8 sm:min-h-[440px] sm:p-12 lg:h-full lg:p-16 ${className}`}
    >
      <div className="relative h-full max-h-[520px] w-full max-w-[560px]">
        <Image
          src="/images/layer.png"
          alt={alt}
          fill
          sizes="(min-width: 1024px) 45vw, 90vw"
          className="object-contain"
          priority={false}
        />
      </div>
    </div>
  );
}
