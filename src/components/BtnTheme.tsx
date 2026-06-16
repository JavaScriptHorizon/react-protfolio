
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";


function BtnTheme() {
    const { theme, setTheme } = useTheme()
    const handleClick = () => {
        setTheme(theme === "light" ? "dark" : "light")
      }
  return (
    <Button size={"icon-lg"}variant={"ghost"} className=" rounded-full" onClick={handleClick}>
        {theme === "light" ? <Moon  className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
    </Button>
  );
}

export default BtnTheme;
