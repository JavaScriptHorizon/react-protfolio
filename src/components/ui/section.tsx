import { cn } from "@/lib/utils";

function Section({
  className,
  children,
  ...props
}: {
  className?: string;
  children?: React.ReactNode;
} & React.ComponentProps<"section">) {
  return (
    <section {...props} className={cn("px-6", className)}>
      <div className=" constainer mx-auto">{children}</div>
    </section>
  );
}

export { Section };
