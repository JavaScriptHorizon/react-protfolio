import { Phone } from "lucide-react";
import { Button } from "../ui/button";
import { Section } from "../ui/section";

const Contact = () => {
  return (
    <Section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden px-4">

      <Button
        className="
          group
          relative
          h-14
          rounded-full
          px-6

          text-lg
          font-bold

          sm:h-16
          sm:px-8
          sm:text-xl

          md:h-20
          md:px-12
          md:text-3xl

          lg:h-24
          lg:px-16
          lg:text-5xl

          transition-all
          duration-500
          hover:scale-105
          hover:shadow-[0_0_50px_rgba(255,0,85,.35)]
        "
      >
        <span className="flex items-center gap-2 sm:gap-3 md:gap-4">
          Contact Me
          <Phone
            className="
              size-5
              transition-transform
              duration-500

              group-hover:rotate-12
              group-hover:scale-110

              sm:size-6
              md:size-8
              lg:size-12
            "
          />
        </span>
      </Button>
    </Section>
  );
};

export default Contact;
