import { useRef } from "react";
import { Section } from "@/components/ui/section";
import { useAnimationAbout } from "@/animations";

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useAnimationAbout({
    containerRef: sectionRef,
  });

  return (
    <Section
      ref={sectionRef}
      id="about"
      className="
        relative
        flex
        min-h-screen
        items-center
        overflow-hidden
        py-20
        text-background
      "
    >
      {/* Background */}
      <div className="absolute inset-0 flex items-center">
        <div className="size-full rounded-4xl bg-primary" />
        <div className="size-full rounded-4xl bg-primary" />

        <div
          className="
            bg-about
            h-full
            w-8
            shrink-0
            rounded-4xl
            bg-foreground

            md:w-16
            lg:w-24
          "
        />

        <div className="size-full rounded-4xl bg-primary" />
        <div className="size-full rounded-4xl bg-primary" />
      </div>

      {/* Content */}
      <div
        className="
          text-about
          relative
          z-10
          mx-auto
          w-full
          max-w-7xl
          px-4
          opacity-0

          sm:px-6
          lg:px-8
        "
      >
        <div className="space-y-6 md:space-y-8">
          <h2
            className="
              text-center
              font-extrabold
              uppercase
              leading-none

              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              xl:text-8xl
            "
          >
            About
            <span className="mx-2 inline-block md:mx-4 lg:mx-6">
              <img
                src="/img/about.png"
                alt="about"
                className="
                  img-about
                  pointer-events-none
                  size-12
                  border
                  border-dashed
                  object-cover
                  shadow-lg

                  sm:size-14
                  md:size-16
                  lg:size-20
                  xl:size-24
                "
              />
            </span>
            Me
          </h2>

          <p
            className="
              mx-auto
              max-w-3xl
              text-center
              leading-relaxed
              text-sm
              sm:text-base
              md:text-lg
              lg:text-xl
              text-muted-foreground
            "
          >
            Full-Stack Web Developer specializing in modern, scalable web
            applications. Expert in React, Next.js, TypeScript, and Node.js.
            Focused on clean code, performance, and exceptional user
            experiences. Helping businesses turn ideas into successful digital
            products. 🚀
          </p>
        </div>
      </div>
    </Section>
  );
};

export default About;
