import { type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

// Register plugins once
gsap.registerPlugin(ScrollTrigger, SplitText, ScrollSmoother);

type UseAnimationProps = {
    containerRef: RefObject<HTMLElement | null>;
};

//
// ============================
// HERO ANIMATION
// ============================
//
export function useAnimationHero({ containerRef }: UseAnimationProps) {
    useGSAP(
        () => {
            if (!containerRef.current) return;

            const heroText = containerRef.current.querySelector(".text-hero");

            if (!heroText) return;

            const split = SplitText.create(heroText, {
                type: "chars",
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                    pin: true,
                },
            });

            tl.to(".hero-reveal", {
                y: -120,
                opacity: 0,
                stagger: 0.08,
                pointerEvents: "none",
                ease: "power2.out",
            })

                .to(".img-hero", {
                    y: 0,
                    x: 0,
                    scale: 1,
                    opacity: 1,
                    rotate: "random(-15,15)",
                    stagger: 0.15,
                    ease: "back.out(1.7)",
                }, "+=0.1")

                .to(".img-hero", {
                    y: () => gsap.utils.random(-120, 120),
                    scale: 0.5,
                    ease: "back.inOut(1.7)",

                })

                .fromTo(
                    split.chars,
                    {
                        opacity: 0,
                        filter: "blur(10px)",
                        x: () => gsap.utils.random(-200, 200),
                        y: () => gsap.utils.random(100, 300),
                    },
                    {
                        opacity: 1,
                        filter: "blur(0px)",
                        x: 0,
                        y: 0,
                        stagger: 0.03,
                        ease: "power3.out",
                    },
                    "<"
                );

            return () => split.revert();
        },
        { scope: containerRef }
    );
}

//
// ============================
// ABOUT ANIMATION
// ============================
//
export function useAnimationAbout({ containerRef }: UseAnimationProps) {
    useGSAP(
        () => {
            if (!containerRef.current) return;

            const text = containerRef.current.querySelector("p");
            if (!text) return;

            const split = SplitText.create(text, {
                type: "chars,words",
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                    pin: true,
                },
            });

            tl.to("#about .bg-about", {
                width: "100%",
                height: "100%",
                duration: 1.5,
                ease: "power2.inOut",
            })

                .to("#about .text-about", {
                    opacity: 1,
                    ease: "power2.out",
                })

                .fromTo(
                    split.chars,
                    {
                        opacity: 0,
                        x: () => gsap.utils.random(-200, 200),
                        y: () => gsap.utils.random(150, 300),
                    },
                    {
                        opacity: 1,
                        x: 0,
                        y: 0,
                        stagger: 0.03,
                        ease: "back.out(1.7)",
                    }
                )

                .to(split.words, {
                    opacity: 0,
                    stagger: 0.02,
                    ease: "power1.inOut",
                })

                .to("#about .img-about", {
                    y: 120,
                    scale: 2,
                    rotate: -25,
                    borderRadius: "50%",
                    ease: "power3.inOut",
                });

            return () => split.revert();
        },
        { scope: containerRef }
    );
}

//
// ============================
// SCROLL SMOOTHER (GLOBAL)
// ============================
//
export function useScrollSmoother() {
    useGSAP(() => {
        const smoother = ScrollSmoother.create({
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 2,
            effects: true,
            smoothTouch: 0.1,
        });

        return () => {
            smoother.kill();
        };
    });
}