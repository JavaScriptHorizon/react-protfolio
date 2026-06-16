"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Logo {
  node: React.ReactNode;
  title?: string;
  href?: string;
}

interface LogoLoopProps {
  logos: Logo[];
  gap?: number;
  logoHeight?: number;
}

export default function LogoLoop({
  logos,
  gap = 100,
  logoHeight = 45,
}: LogoLoopProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const track = trackRef.current;
    const container = containerRef.current;

    if (!track || !container) return;

    const distance = track.scrollWidth / 2;

    gsap.to(track, {
      x: -distance,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  });

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      <div ref={trackRef} className="flex w-max" style={{ gap }}>
        {[...logos, ...logos].map((logo, i) => (
          <a
            key={i}
            href={logo.href}
            target="_blank"
            rel="noreferrer"
            className="transition-transform duration-300 hover:scale-125"
          >
            <div style={{ fontSize: logoHeight }}>{logo.node}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
