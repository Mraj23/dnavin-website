"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration = 1800, decimals = 0) {
  const [value, setValue] = useState(0);
  const [triggered, setTriggered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTriggered(true);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!triggered) return;
    let start: number | null = null;
    const tick = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(parseFloat((eased * target).toFixed(decimals)));
      if (p < 1) requestAnimationFrame(tick);
      else setValue(target);
    };
    requestAnimationFrame(tick);
  }, [triggered, target, duration, decimals]);

  return { value, ref };
}

export default function StatCards() {
  const { value: years, ref: yearsRef } = useCountUp(40, 1800, 0);
  const { value: minCt, ref: minCtRef } = useCountUp(5, 1600, 0);

  const logoRef = useRef<HTMLDivElement>(null);
  const [logoVisible, setLogoVisible] = useState(false);

  useEffect(() => {
    const el = logoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLogoVisible(true);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="card-grid">
      {/* 40+ Years */}
      <div
        ref={yearsRef}
        className="card card--dark text-center"
      >
        <p className="font-display text-white text-5xl tracking-wide mb-3">
          {years}+
        </p>
        <p className="text-body-sm-light">Years of Diamond Industry Experience</p>
      </div>

      {/* 0.005ct */}
      <div
        ref={minCtRef}
        className="card card--muted text-center"
      >
        <p className="font-display text-black text-5xl tracking-wide mb-3">
          0.00{minCt}ct
        </p>
        <p className="text-body-sm">To 0.30ct Ultra-Premium Polished Diamonds</p>
      </div>

      {/* Sightholder logo — fade + scale in */}
      <div
        ref={logoRef}
        className="card card--dark flex items-center justify-center p-8"
        style={{
          opacity: logoVisible ? 1 : 0,
          transform: logoVisible ? "scale(1)" : "scale(0.92)",
          transition:
            "opacity 1.2s cubic-bezier(0.23, 1, 0.32, 1), transform 1.2s cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      >
        <Image
          src="/images/sightholder.png"
          alt="De Beers Sightholder"
          width={200}
          height={120}
          className="object-contain"
        />
      </div>
    </div>
  );
}
