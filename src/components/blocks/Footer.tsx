import { LINKS } from "@/constants";
import { ArrowUpRight } from "lucide-react";
import { Button } from "../ui/button";

function Footer() {
  return (
    <footer>
      <div className=" mx-auto container px-4 py-12 grid md:grid-cols-3 gap-8 items-center">
        {/* Left */}
        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Walid Supr1.
          <br />
          Crafted with passion & precision.
        </div>

        {/* Center */}
        <div className="flex justify-center gap-6 text-sm font-medium">
          {LINKS.map((l, idx) => (
            <Button asChild variant={"link"} size={"sm"}>
              <a className="capitalize" href={l.path} key={idx}>
                {l.name}
              </a>
            </Button>
          ))}
        </div>

        {/* Right */}
        <div className="flex md:justify-end justify-center">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-sm hover:text-foreground transition"
          >
            Back to top <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
