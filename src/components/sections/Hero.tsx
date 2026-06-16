import { ArrowUpRight, Zap } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { IMGS, LINKS } from "@/constants";
import { useAnimationHero } from "@/animations";
import { useRef } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  useAnimationHero({ containerRef: sectionRef });

  return (
    <Section
      id="hero"
      ref={sectionRef}
      className="dark relative h-dvh flex flex-col justify-center items-center overflow-hidden text-foreground bg-linear-to-b to-background from-primary to-50%"
    >
      {/* bg2.png => mix-blend-darken bg-blend-color-dodge */}
      <div className="bg-[url(/img/b3.png)] bg-center bg-cover bg-foreground dark:bg-background mix-blend-darken bg-blend-color-dodge absolute inset-0" />
      <div className="flex flex-col items-center text-center space-y-8">
        <div className="hero-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.3em]">
          <Zap className="size-3 fill-current animate-pulse" />
          <span>Crafting Future-Ready Web Apps</span>
        </div>

        <h1 className="hero-reveal text-6xl md:text-[7.5rem] font-black tracking-tighter leading-[0.85] uppercase">
          Digital <br />
          <span className="text-transparent bg-clip-text bg-linear-to-b from-foreground to-foreground/30 italic font-serif lowercase">
            architect
          </span>
        </h1>

        <div className="hero-reveal max-w-lg">
          <p className="text-lg text-muted-foreground leading-relaxed">
            I bridge the gap between{" "}
            <span className="text-foreground font-bold italic">
              complex engineering
            </span>{" "}
            and{" "}
            <span className="text-foreground font-bold">intuitive design</span>.
          </p>
        </div>

        <div className="hero-reveal flex flex-wrap justify-center gap-6 pt-4">
          <Button
            size="lg"
            asChild
            className="rounded-none h-14 px-10 text-base font-bold group bg-foreground text-background hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            <a
              target="_blank"
              href="https://github.com/JavaScriptHorizon?tab=repositories"
            >
              EXPLORE MY WORK
              <ArrowUpRight className="ml-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </Button>

          <div className="flex items-center gap-2 border-l pl-6 border-border/50">
            {LINKS.map((link) => (
              <Button asChild variant={"ghost"} size={"icon"}>
                <a key={link.name} href={link.path}>
                  {link.icon}
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="size-full pr-img-hero absolute inset-0 flex justify-center items-center pointer-events-none">
        {IMGS.map((img, idx) => (
          <div
            className="img-hero opacity-0 shadow pointer-events-none size-24 lg:size-72 bg-background"
            key={idx}
          >
            <img src={img} className="size-full object-cover" />
          </div>
        ))}
      </div>
      <h1 className="text-hero text-[10rem] sm:text-[12rem] lg:text-[18rem] text-foreground absolute font-bold uppercase text-center bottom-0 inset-x-0 mx-auto -z-10">
        mohamed
      </h1>
    </Section>
  );
}
