import {
  BadgeCheck,
  GithubIcon,
  LinkedinIcon,
  SendIcon,
  TwitterIcon,
} from "lucide-react";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiPrisma,
  SiPostgresql,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiDocker,
  SiGithub,
  SiVercel,
  SiRedux,
  SiFramer,
} from "react-icons/si";
import { Section } from "@/components/ui/section";
import FlowingMenu from "@/components/FlowingMenu";
import { Button } from "@/components/ui/button";
import LogoLoop from "@/components/LogoLoop";
import CurvedLoop from "@/components/CurvedLoop";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const LINKS = [
  {
    name: "github",
    path: "https://github.com",
    icon: <GithubIcon className="w-4 h-4" />,
  },
  {
    name: "linkedin",
    path: "https://linkedin.com",
    icon: <LinkedinIcon className="w-4 h-4" />,
  },
  {
    name: "twitter",
    path: "https://twitter.com",
    icon: <TwitterIcon className="w-4 h-4" />,
  },
  {
    name: "email",
    path: "mailto:msupr1walid@gmail.com",
    icon: <SendIcon className="w-4 h-4" />,
  },
];

const demoItems = [
  {
    link: "#",
    text: "Mojave",
    image: "https://picsum.photos/600/400?random=1",
  },
  {
    link: "#",
    text: "Sonoma",
    image: "https://picsum.photos/600/400?random=2",
  },
  {
    link: "#",
    text: "Monterey",
    image: "https://picsum.photos/600/400?random=3",
  },
  {
    link: "#",
    text: "Sequoia",
    image: "https://picsum.photos/600/400?random=4",
  },
];

function Hero() {
  useGSAP(() => {
    const ti = gsap.timeline();
    ti.from(".image-hero", {
      y: -200,
      opacity: 0,
      duration: 1,
      ease: "sine",
    }).from(
      ".text-hero",
      {
        y: -200,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      },
  
    );
  }, []);
  return (
    <Section className="pb-20">
      <div className="grid md:grid-cols-2 ">
        <div className="space-y-6 py-12 text-hero">
          <div className="flex items-end">
            <div className="size-26 bg-muted rounded-full overflow-hidden border-2 border-pink-500">
              <img
                src="/MW.png"
                alt="profile"
                className="w-full h-full object-cover"
              />
            </div>
            <BadgeCheck className="size-5 text-pink-500" />
          </div>
          <h1 className="text-4xl font-light">
            Softwatr developer, designer,{" "}
            <span className=" font-mono block">and amateur astronaut.</span>
          </h1>
          <p className="text-base text-muted-foreground">
            I am a software developer and designer with a passion for creating
            beautiful and functional products. I have a background in computer
            science and design, and I am always looking for new challenges and
            opportunities to learn.
          </p>
          <div className="bg-background p-1.5 flex items-center gap-3 rounded-full w-max border">
            {LINKS.map((l, idx) => (
              <a key={idx} href={l.path}>
                <Button
                  variant={"ghost"}
                  size={"icon"}
                  className="capitalize rounded-full"
                >
                  {l.icon}
                </Button>
              </a>
            ))}
          </div>
        </div>
        <div>
          <div className="w-8/12 h-auto image-hero bg-accent mx-auto rounded-b-full overflow-hidden border">
            <img
              src="/hero.png"
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      <div className="h-auto py-12">
        <CurvedLoop
          curveAmount={280}
          marqueeText="Be ✦ Creative ✦ With ✦ Me ✦ Horizon ✦"
        />
      </div>
    </Section>
  );
}

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  {
    node: <SiTypescript />,
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
  },
  {
    node: <SiTailwindcss />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },

  // Backend
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiExpress />, title: "Express", href: "https://expressjs.com" },
  { node: <SiPrisma />, title: "Prisma", href: "https://www.prisma.io" },

  // Database
  {
    node: <SiPostgresql />,
    title: "PostgreSQL",
    href: "https://www.postgresql.org",
  },
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com" },

  // State / Animation
  { node: <SiRedux />, title: "Redux", href: "https://redux.js.org" },
  {
    node: <SiFramer />,
    title: "Framer Motion",
    href: "https://www.framer.com/motion/",
  },

  // DevOps
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com" },
  { node: <SiVercel />, title: "Vercel", href: "https://vercel.com" },
];

// Alternative with image sources

function Skills() {
  return (
    <Section className="p-0 bg-muted/40 backdrop-blur-sm">
      <LogoLoop
        logos={techLogos}
        speed={100}
        direction="left"
        logoHeight={60}
        gap={60}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        className="py-6!"
        fadeOutColor="var(--bg-neutral-900)"
        ariaLabel="Technology partners"
      />
    </Section>
  );
}

function About() {
  return (
    <Section className="py-12">
      <div className="grid md:grid-cols-3 gap-10 items-center">
        {/* LEFT CONTENT */}
        <div className="md:col-span-2 space-y-8">
          <Button
            variant="outline"
            className="rounded-full px-6 text-sm tracking-wide"
          >
            About Me
          </Button>

          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
            Design has always been more <br />
            than just a job — it's my passion
          </h2>

          <p className="text-muted-foreground max-w-xl leading-relaxed">
            I craft digital experiences that combine aesthetics with
            functionality. My goal is to build products that not only look
            beautiful but also perform flawlessly.
          </p>

          <div className="relative w-full rounded-2xl overflow-hidden shadow-xl group">
            <video
              src="/2026.mp4"
              className="w-full object-cover aspect-video transition-transform duration-700 group-hover:scale-105"
              autoPlay
              loop
              muted
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition duration-500" />
          </div>
        </div>

        {/* RIGHT STATS */}
        <div className="grid gap-6">
          <div className="bg-muted/40 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-md transition text-center">
            <h4 className="text-4xl font-bold">3+</h4>
            <p className="text-sm text-muted-foreground mt-2">
              Years Experience
            </p>
          </div>

          <div className="bg-muted/40 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-md transition text-center">
            <h4 className="text-4xl font-bold">25+</h4>
            <p className="text-sm text-muted-foreground mt-2">
              Projects Completed
            </p>
          </div>

          <div className="bg-muted/40 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-md transition text-center">
            <h4 className="text-4xl font-bold">100%</h4>
            <p className="text-sm text-muted-foreground mt-2">
              Passion & Dedication
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Menu() {
  return (
    <Section className="relative h-dvh w-full px-0 overflow-hidden">
      {/* Content Layer */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <FlowingMenu
          items={demoItems}
          speed={20}
          textColor="#ffffff"
          bgColor="transparent"
          marqueeBgColor="#ffffff"
          marqueeTextColor="#060010"
          borderColor="rgba(255,255,255,0.2)"
        />
      </div>
    </Section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Skills />
      <About />
      <Menu />
    </>
  );
}

export default Home;
