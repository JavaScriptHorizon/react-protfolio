import { cn } from "@/lib/utils";
import { Separator } from "./separator";

function Section({
  className,
  children,
  ...props
}: {
  className?: string;
  children?: React.ReactNode;
  props?: React.ComponentProps<"div">;
}) {
  return (
    <section>
      <div {...props} className={cn("px-6", className)}>
        {children}
      </div>
      <Separator />
    </section>
  );
}

export { Section };
