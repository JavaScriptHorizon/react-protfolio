import BtnTheme from "./BtnTheme";

type Link = {
  path: string;
  name: string;
};

const LINKS: Link[] = [
  {
    path: "/",
    name: "home",
  },
  {
    path: "/about",
    name: "about",
  },
  {
    path: "/projects",
    name: "projects",
  },
];

function Navbar() {
  return (
    <header className="py-4 z-10 flex items-center justify-center absolute w-full top-0">
      <nav className="px-6 py-3 rounded-full bg-primary text-primary-foreground border shadow">
        <ul className="flex items-center gap-3">
          {LINKS.map((l, idx) => (
            <li key={idx}>
              <a className="text-base capitalize" href={l.path}>
                {l.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <BtnTheme />
    </header>
  );
}

export default Navbar;
