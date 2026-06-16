import { Volume2, VolumeX } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export default function BtnAud() {
  const [open, setOpen] = useState(false);

  const handlePlayAud = async () => {
    setOpen((pev) => !pev);
  };

  return (
    <Button variant={"ghost"} onClick={handlePlayAud} size={"icon-lg"} className="rounded-full">
      {open ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
      {open && <audio autoPlay src="/aud/bg.mp3" loop />}
    </Button>
  );
}
