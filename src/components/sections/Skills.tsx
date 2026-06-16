import LogoLoop from "@/components/blocks/LogoLoop";
import { Section } from "@/components/ui/section";
import { TECH_LOGOS } from "@/constants";

function Skills() {
  return (
    <Section id="skills" className="py-20 group/skills border-border relative">
      <div className="absolute text-foreground inset-0 flex items-center justify-center pointer-events-none opacity-[0.2] select-none text-[20vw] font-black ">
        STACK
      </div>

      <p className="text-center text-[10px] font-bold uppercase tracking-[0.5em] text-muted-foreground mb-12">
        The technologies I master
      </p>

      <LogoLoop logos={TECH_LOGOS} speed={60} logoHeight={45} gap={100} />
    </Section>
  );
}

export default Skills;
