
import BtnTheme from "../BtnTheme";
import BtnAud from "../BtnAud";

function Navbar() {
  return (
    <header className=" fixed top-4 inset-x-0 flex justify-center px-4 z-50">
      <nav className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-background shadow-lg shadow-black/5 transition-all duration-300 hover:border-primary/20">
        <div className="flex items-center gap-1">
          <BtnTheme />
          <BtnAud />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
