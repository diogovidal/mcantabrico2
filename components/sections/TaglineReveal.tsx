"use client";

import { useReveal } from "@/hooks/useReveal";

const TEXT =
  "En EMCantábrico priorizamos entender el problema antes de intervenir: escuchamos lo que describe el cliente, lo contrastamos con una revisión mecánica y, cuando es necesario, con una diagnosis electrónica.";

export function TaglineReveal() {
  const ref = useReveal<HTMLParagraphElement>();
  const words = TEXT.split(" ");

  return (
    <section className="border-y border-border bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p
          ref={ref}
          data-reveal
          className="text-2xl leading-snug font-semibold text-text-primary sm:text-4xl sm:leading-snug"
        >
          {words.map((word, i) => (
            <span key={i} className="tagline-word" style={{ transitionDelay: `${i * 28}ms` }}>
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
