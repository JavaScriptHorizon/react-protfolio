import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

const TEXT_TAGS = ["H1", "H2", "H3", "H4", "H5", "H6", "P", "SPAN"];

const CursorMouse = () => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cursor = ref.current;

    if (!cursor) return;

    const xTo = gsap.quickTo(cursor, "left", {
      duration: 0.2,
      ease: "power3.out",
    });

    const yTo = gsap.quickTo(cursor, "top", {
      duration: 0.2,
      ease: "power3.out",
    });

    const handleMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      xTo(e.clientX);
      yTo(e.clientY);

      if (TEXT_TAGS.includes(target.tagName)) {
        gsap.to(cursor, {
          scaleX: 0.25,
          scaleY: 2,
          duration: 0.3,
          ease: "power2.out",
        });
      } else {
        gsap.to(cursor, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    document.addEventListener("mousemove", handleMove);

    return () => {
      document.removeEventListener("mousemove", handleMove);
    };
  });

  return (
    <div
      ref={ref}
      className="
        fixed
        left-0
        top-0
        z-50

        size-6
        -translate-x-1/2
        -translate-y-1/2

        rounded-full
        bg-foreground

        mix-blend-difference
        pointer-events-none

        will-change-transform
      "
    />
  );
};

export default CursorMouse;
