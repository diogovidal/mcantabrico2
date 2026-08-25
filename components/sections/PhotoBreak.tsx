import Image from "next/image";
import { Reveal } from "@/components/Reveal";

export function PhotoBreak() {
  return (
    <section className="relative border-b border-border">
      <Reveal as="div" className="relative h-[50vh] min-h-[340px] w-full overflow-hidden sm:h-[60vh]">
        <Image
          src="/images/nave2.jpg"
          alt="Interior del taller EMCantábrico, con elevadores y zona de trabajo"
          fill
          sizes="(min-width: 1024px) calc(100vw - 340px), 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark/70 via-transparent to-transparent" />
        <p className="absolute bottom-6 left-4 font-mono text-[11px] font-bold tracking-widest text-white/90 uppercase sm:left-8 lg:left-14">
          Zona de trabajo · Bobes
        </p>
      </Reveal>
    </section>
  );
}
