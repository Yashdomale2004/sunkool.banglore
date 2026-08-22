"use client";

/* Ported verbatim from the Nagpur reference (src/components/CountUp.tsx) — a
   vanilla requestAnimationFrame counter driven by IntersectionObserver, using
   the .stat-value/.static-part/.animated-number classes (not GSAP). */

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/lib/useInView";

function easeOutExpo(t: number) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function useAnimatedNumber(target: number, inView: boolean, duration = 1200) {
  const [value, setValue] = useState(0);
  const valueRef = useRef(0);

  useEffect(() => {
    if (!inView) return;

    if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      valueRef.current = target;
      setValue(target);
      return;
    }

    let raf: number;
    const start = performance.now();
    const from = valueRef.current;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const next = Math.round(from + (target - from) * easeOutExpo(t));
      valueRef.current = next;
      setValue(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);

  return value;
}

type StatNumberProps = {
  target: number;
  prefix?: string;
  suffix?: string;
  ariaLabel: string;
  minWidth?: string;
  className?: string;
};

export function StatNumber({ target, prefix, suffix, ariaLabel, minWidth = "2ch", className = "" }: StatNumberProps) {
  const { ref, inView } = useInView<HTMLParagraphElement>(0.4);
  const value = useAnimatedNumber(target, inView);

  return (
    <p ref={ref} className={`stat-value font-display ${className}`} aria-label={ariaLabel}>
      {prefix ? <span className="static-part">{prefix}</span> : null}
      <span aria-hidden="true" className="animated-number" style={{ minWidth }}>
        {value}
      </span>
      {suffix ? <span className="static-part font-normal">{suffix}</span> : null}
    </p>
  );
}

type StatRangeProps = {
  from: number;
  to: number;
  suffix?: string;
  ariaLabel: string;
  className?: string;
};

export function StatRange({ from, to, suffix = "%", ariaLabel, className = "" }: StatRangeProps) {
  const { ref, inView } = useInView<HTMLParagraphElement>(0.4);
  const fromValue = useAnimatedNumber(from, inView);
  const toValue = useAnimatedNumber(to, inView, 1400);

  return (
    <p ref={ref} className={`stat-value font-display ${className}`} aria-label={ariaLabel}>
      <span aria-hidden="true" className="animated-number" style={{ minWidth: "2ch" }}>
        {fromValue}
      </span>
      <span className="static-part">&#8211;</span>
      <span aria-hidden="true" className="animated-number" style={{ minWidth: "3ch" }}>
        {toValue}
      </span>
      <span className="static-part">{suffix}</span>
    </p>
  );
}
