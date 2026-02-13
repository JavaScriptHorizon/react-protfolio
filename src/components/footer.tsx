import { ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer>
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8 items-center">
        {/* Left */}
        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Walid Supr1.
          <br />
          Crafted with passion & precision.
        </div>

        {/* Center */}
        <div className="flex justify-center gap-6 text-sm font-medium">
          <a
            href="https://github.com"
            target="_blank"
            className="hover:text-foreground transition"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            className="hover:text-foreground transition"
          >
            LinkedIn
          </a>
          <a
            href="mailto:youremail@example.com"
            className="hover:text-foreground transition"
          >
            Contact
          </a>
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
