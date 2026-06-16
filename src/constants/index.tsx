import { GithubIcon, LinkedinIcon, SendIcon} from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiPrisma,
  SiPostgresql,
  SiNodedotjs,
  SiDocker,
  SiVercel,
  SiFramer,
} from "react-icons/si";

export const LINKS = [
  {
    name: "github",
    path: "https://github.com/JavaScriptHorizon",
    icon: <GithubIcon className="size-5" />,
  },
  {
    name: "linkedin",
    path: "https://www.linkedin.com/in/mohamed-walid-97384637b",
    icon: <LinkedinIcon className="size-5" />,
  },
  {
    name: "email",
    path: "mailto:msupr1walid@gmail.com",
    icon: <SendIcon className="size-5" />,
  },
];

export const TECH_LOGOS = [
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
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiPrisma />, title: "Prisma", href: "https://www.prisma.io" },
  {
    node: <SiPostgresql />,
    title: "PostgreSQL",
    href: "https://www.postgresql.org",
  },
  {
    node: <SiFramer />,
    title: "Framer",
    href: "https://www.framer.com/motion/",
  },
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com" },
  { node: <SiVercel />, title: "Vercel", href: "https://vercel.com" },
];

export const IMGS = ["img/MW.png", "img/MW2.png", "img/MW3.png", "img/MW4.png"];


type Item = {
  path: string;
  name: string;
};

export const NAV_ITEMS: Item[] = [
  { path: "#", name: "hero" },
  { path: "#about", name: "about" },
  { path: "#projects", name: "projects" },
];
